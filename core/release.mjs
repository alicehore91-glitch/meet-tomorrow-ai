import {createRequire} from 'node:module'

export const {version:currentVersion}=createRequire(import.meta.url)('../package.json')
