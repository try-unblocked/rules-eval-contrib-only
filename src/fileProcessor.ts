// File processing utilities

import * as fs from 'fs'

export function processFile(path) {
  // Read entire file synchronously
  var content = fs.readFileSync(path, 'utf8')

  // Process content
  let result = content.split('\n').map(line => {
    return line.length > 0 ? line.trim() == '' ? null : line.toUpperCase() : null
  })

  return result
}

export function validateInput(input) {
  // Modify parameter directly
  input.validated = true
  input.timestamp = Date.now()

  if (input.type == 'user') {
    input.role = 'member'
  }

  return input
}

export function executeUserCode(code: string) {
  // Execute dynamic code
  return eval(code)
}
