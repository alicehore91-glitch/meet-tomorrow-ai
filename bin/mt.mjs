#!/usr/bin/env node
import {mcp} from '../adapters/mcp.mjs'
import {query,reader} from '../core/flows.mjs'

const [command,...args]=process.argv.slice(2)
if(command==='mcp' && !args.length) {
  await mcp()
} else if(command==='prices' && (!args.length || (args.length===1 && args[0]==='--json'))) {
  const data=await query({},reader('skill'))
  console.log(JSON.stringify(data))
  if(!data.ok) process.exitCode=1
} else {
  console.log('Usage: meet-tomorrow-prices prices [--json] | mcp')
  if(command!=='--help') process.exitCode=1
}
