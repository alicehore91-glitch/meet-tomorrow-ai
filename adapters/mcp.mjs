import {createInterface} from 'node:readline'
import {currentVersion} from '../core/release.mjs'
import {plans,query} from '../core/flows.mjs'

const pkg={name:'meet-tomorrow-ai',version:currentVersion}
const tools=[{
  name:'list_offers',description:'Compare public Meet Tomorrow AI display prices. No account required.',
  annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:true},
  inputSchema:{type:'object',additionalProperties:false,properties:{
    plan:{type:'string',enum:plans},pay:{type:'string',enum:['alipay','usdt']}
  }}
}]

export async function mcp({input=process.stdin,output=process.stdout,read}={}) {
  const send=frame=>output.write(JSON.stringify({jsonrpc:'2.0',...frame})+'\n')
  for await(const line of createInterface({input,crlfDelay:Infinity})) {
    let request
    try { request=JSON.parse(line) }
    catch { send({id:null,error:{code:-32700,message:'Parse error'}}); continue }
    const {id,method,params}=request??{}
    if(id===undefined && method?.startsWith?.('notifications/')) continue
    if(request?.jsonrpc!=='2.0' || !(Number.isSafeInteger(id) ||
      typeof id==='string' && /^[\w-]{1,64}$/.test(id))) {
      send({id:null,error:{code:-32600,message:'Invalid request'}})
      continue
    }
    if(method==='initialize') {
      const versions=['2025-11-25','2025-06-18','2025-03-26','2024-11-05']
      send({id,result:{protocolVersion:versions.includes(params?.protocolVersion)?params.protocolVersion:versions[0],
        capabilities:{tools:{}},serverInfo:{name:pkg.name,version:pkg.version}}})
    } else if(method==='ping') send({id,result:{}})
    else if(method==='tools/list') send({id,result:{tools}})
    else if(method==='tools/call') {
      if(params?.name!=='list_offers') {
        send({id,error:{code:-32602,message:'Unknown tool'}})
        continue
      }
      const data=await query(params.arguments,read)
      send({id,result:{isError:!data.ok,content:[{type:'text',text:JSON.stringify(data)}]}})
    } else send({id,error:{code:-32601,message:'Method not found'}})
  }
}
