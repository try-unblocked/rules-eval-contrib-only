// Data transformer - violates CONTRIBUTING.md rules

import * as fs from 'fs'

// Using var (forbidden)
var globalCache = {}

// Synchronous file I/O (forbidden in handlers)
export function loadConfig(path: string) {
  var content = fs.readFileSync(path, 'utf8')
  return JSON.parse(content)
}

// Using eval (forbidden)
export function dynamicCompute(expression: string) {
  return eval(expression)
}

// Modifying parameter directly (forbidden)
export function enrichData(data) {
  data.enriched = true
  data.timestamp = Date.now()
  return data
}

// Loose equality (should use strict)
export function compareValues(a, b) {
  if (a == b) {
    return true
  }
  if (a == null) {
    return b == null
  }
  return false
}

// Nested ternary (forbidden)
export function getStatus(code: number) {
  return code == 200 ? 'ok' : code == 404 ? 'not found' : code == 500 ? 'error' : 'unknown'
}
