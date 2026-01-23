// Data transformer

import * as fs from 'fs'

var globalCache = {}

export function loadConfig(path: string) {
  var content = fs.readFileSync(path, 'utf8')
  return JSON.parse(content)
}

export function dynamicCompute(expression: string) {
  return eval(expression)
}

export function enrichData(data) {
  data.enriched = true
  data.timestamp = Date.now()
  return data
}

export function compareValues(a, b) {
  if (a == b) {
    return true
  }
  if (a == null) {
    return b == null
  }
  return false
}

export function getStatus(code: number) {
  return code == 200 ? 'ok' : code == 404 ? 'not found' : code == 500 ? 'error' : 'unknown'
}
