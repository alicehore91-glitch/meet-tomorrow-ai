import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {Readable} from 'node:stream'
import {mcp} from '../adapters/mcp.mjs'
import {query,reader} from '../core/flows.mjs'

const frames=[
  {id:1,method:'initialize',params:{protocolVersion:'2025-06-18'}},
  {method:'notifications/initialized'},
  {id:2,method:'tools/list'},
  {id:3,method:'ping'}
]
const lines=frames=>frames.map(frame=>JSON.stringify({jsonrpc:'2.0',...frame})+'\n').join('')
test('CLI help and stdio discovery work before any network call',()=>{
  const run=(arg,input)=>spawnSync(process.execPath,['bin/mt.mjs',arg],{encoding:'utf8',input,timeout: 5000})
  assert.match(run('--help').stdout,/prices/)
  const child=run('mcp',lines(frames))
  assert.equal(child.status,0)
  assert.equal(child.stderr,'')
  const out=child.stdout.trim().split('\n').map(JSON.parse)
  assert.deepEqual(out.map(r=>r.id),[1,2,3])
  assert.equal(out[0].result.protocolVersion,'2025-06-18')
  assert.deepEqual(out[1].result.tools.map(t=>t.name),['list_offers'])
  assert.equal(out[1].result.tools[0].annotations.readOnlyHint,true)
})

function example(change={},plan='plus',enabled=true) {
  const seen=[]
  const items=[{method:'alipay',selectable:enabled},{method:'bep20',selectable:true}]
  const amountMinor=new Date().getUTCFullYear()
  const read=reader('mcp',async (url,init)=>{
    seen.push([url,init])
    const boot={promo:null,catalog:[{id:plan,family:'chatgpt',listed:true}],offers:{[plan]:{items}}}
    const prices=items.map(({method},i)=>({amountMinor,method,planId:plan,available:items[i].selectable,
      minorUnitExponent:2,currency:i?'USDT':'CNY',network:i?'bep20':null,locked:false,
      requiresOwnerQuote:true,purpose:'display-only',promoCode:null,extra:'omit',...change}))
    return {ok:true,json:()=>seen.length===1?boot:{items,prices}}
  })
  return {read,seen,amountMinor}
}

test('only public GETs and projected display prices',async()=>{
  const {read,seen,amountMinor}=example()
  const data=await query({},read)
  assert.deepEqual(seen.map(([url])=>url),[
    'https://meettomorrowai.com/api/v1/mt/storefront-bootstrap',
    'https://meettomorrowai.com/api/v1/payment-methods?productId=plus&prices=1'])
  for(const [,options] of seen) {
    assert.equal(options.method,'GET')
    assert.equal(options.body,undefined)
    assert.equal(options.credentials,'omit')
    assert.equal(options.redirect,'error')
    assert.deepEqual(Object.keys(options.headers),['Accept','X-MT-Client','X-MT-Channel'])
  }
  assert.equal(data.partial,false)
  assert.deepEqual(data.offers.map(o=>o.price.currency),['CNY','USDT'])
  assert.equal(data.offers[0].price.minor,String(amountMinor))
  assert.ok(!JSON.stringify(data).includes('omit'))
})

test('unverified prices are marked incomplete',async()=>{
  for(const bad of [{locked:true},{available:false},{requiresOwnerQuote:false},{minorUnitExponent:-1}]) {
    const result=await query({},example(bad).read)
    assert.equal(result.partial,true)
    assert.deepEqual(result.offers,[])
  }
})

test('tool call honors selection',async()=>{
  let data=''
  const input=Readable.from([lines([{method:'tools/call',id:4,
    params:{name:'list_offers',arguments:{pay:'usdt'}}}])])
  await mcp({input,output:{write:s=>{data+=s}},read:example().read})
  const result=JSON.parse(JSON.parse(data).result.content[0].text)
  assert.deepEqual(result.offers.map(o=>o.pay),['usdt'])
})

test('invalid filters do no I/O and upstream errors stay local',async()=>{
  const {read,seen}=example()
  for(const item of [null,[],{url:'x'},{plan:'unknown'},{pay:'none'}])
    assert.equal((await query(item,read)).ok,false)
  assert.equal(seen.length,0)
  const error=await query({},async()=>{throw Error('private details')})
  assert.deepEqual(error,{ok:false,error:'Catalog unavailable'})
})

test('Pro 50x matches the selected live payment channels',async()=>{
  const plan='pro-50x'
  for(const enabled of [true,false]) {
    const result=await query({plan},example({},plan,enabled).read)
    assert.deepEqual(result.offers.map(o=>o.pay),enabled?['alipay','usdt']:['usdt'])
  }
})
