import {currentVersion} from './release.mjs'

export const plans = ['plus','pro-5x','pro-20x','pro-50x']
const PLAN_LABELS = Object.freeze({
  plus: 'ChatGPT Plus',
  'pro-5x': 'ChatGPT Pro 5x',
  'pro-20x': 'ChatGPT Pro 20x',
  'pro-50x': 'ChatGPT Pro 50x'
})

export function planLabel(plan) {
  return PLAN_LABELS[plan] ?? String(plan)
}

export function formatDecimal(minor, exponent) {
  const raw = String(minor)
  if (exponent === 0) return raw
  const padded = raw.padStart(exponent + 1, '0')
  const intPart = padded.slice(0, -exponent)
  const fracPart = padded.slice(-exponent)
  const trimmed = fracPart.replace(/0+$/, '')
  const frac = trimmed.length >= 2 ? trimmed : fracPart.slice(0, 2)
  return `${intPart}.${frac}`
}

export function formatAmount(money) {
  const value = formatDecimal(money.minor, money.exponent)
  return money.currency === 'CNY' ? `¥${value}` : `${value} ${money.currency}`
}

export const method=pay=>pay==='usdt'?'bep20':'alipay'
export const network=pay=>pay==='usdt'?'BEP20':null
export const uint=n=>Number.isSafeInteger(n)&&n>=0
export function money(value,pay,exponent=value.minorUnitExponent) {
  requireThat(uint(value.amountMinor) && value.amountMinor>0 && exponent===2 &&
    value.currency===(pay==='usdt'?'USDT':'CNY'),'REVIEW')
  return {minor:String(value.amountMinor),exponent,currency:value.currency}
}
export function displayPrice(value,plan,pay,promo) {
  requireThat(value?.available===true && value.planId===plan && value.method===method(pay) &&
    value.network===(pay==='usdt'?'bep20':null) && value.purpose==='display-only' &&
    value.locked===false && value.requiresOwnerQuote===true && value.promoCode===promo)
  return money(value,pay)
}

function requireThat(ok) {
  if(!ok) throw Error('Unavailable')
}

export function reader(channel,request=fetch) {
  const ref=null
  async function call(path) {
    const response=await request('https://meettomorrowai.com/api/v1'+path,{
      method:'GET',redirect:'error',credentials:'omit',signal:AbortSignal.timeout(10000),
      headers:{Accept:'application/json','X-MT-Client':'meet-tomorrow-ai/'+currentVersion,'X-MT-Channel':channel}
    })
    requireThat(response.ok)
    return response.json()
  }
  return async function listOffers({plan,pay}) {
    const boot=await call('/mt/storefront-bootstrap')
    requireThat(boot.promo===ref && Array.isArray(boot.catalog))
    const offers=[],channels=[]
    let partial=false
    for(const p of plans) {
      if(plan && p!==plan || !boot.catalog.some(c=>c.id===p && c.listed===true && c.family==='chatgpt')) continue
      let methods
      try { methods=await call('/payment-methods?productId='+p+'&prices=1') }
      catch { partial=true }
      // The live method list may differ from the earlier storefront snapshot.
      for(const m of ['alipay','usdt']) {
        if(pay && pay!==m) continue
        const key=method(m)
        const item=Array.isArray(methods?.items) && methods.items.find(row=>row?.method===key)
        const known=typeof item?.selectable==='boolean'
        const enabled=item?.selectable===true
        channels.push({plan:p,method:key,known,enabled})
        if(!known) partial=true
        if(!enabled) continue
        try {
          const raw=methods.prices.find(row=>row?.method===key)
          const price=displayPrice(raw,p,m,ref)
          offers.push({plan:p,pay:m,price,locked:false})
        } catch { partial=true }
      }
    }
    return {observedAt:Date.now(),offers,channels,partial}
  }
}

export async function query(input={},read=reader('mcp')) {
  if(!input || typeof input!=='object' || Array.isArray(input) ||
    Object.keys(input).some(key=>!['plan','pay'].includes(key)) ||
    (input.plan!==undefined && !plans.includes(input.plan)) ||
    (input.pay!==undefined && !['alipay','usdt'].includes(input.pay))) {
    return {ok:false,error:'Invalid plan or payment method'}
  }
  try {
    const data=await read(input)
    return {...data,ok:true,offers:data.offers.map(item=>({
      ...item,label:planLabel(item.plan),amount:formatAmount(item.price)
    }))}
  } catch {
    return {ok:false,error:'Catalog unavailable'}
  }
}
