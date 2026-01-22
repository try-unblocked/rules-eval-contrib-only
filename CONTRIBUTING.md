# Contributing to this Project

## Code Standards

### Required Practices

- All functions must have explicit return types
- Use strict equality (`===`) instead of loose equality (`==`)
- Avoid nested ternaries - use if/else or early returns
- Maximum function length is 50 lines
- Maximum file length is 400 lines

### Forbidden Patterns

- No `eval()` or `new Function()`
- No `var` - use `const` or `let`
- No `arguments` object - use rest parameters
- No modifying function parameters directly
- No synchronous file I/O in request handlers

## Git Workflow

- Branch from `main` for features
- Use feature branches named `feature/<ticket-id>-<description>`
- Rebase before merging to keep linear history
- Delete branches after merging

## Review Checklist

Before requesting review, ensure:

- [ ] Code compiles without warnings
- [ ] All tests pass locally
- [ ] New code has test coverage
- [ ] Documentation is updated
- [ ] No secrets or credentials in code
- [ ] Error messages are user-friendly

## Performance Guidelines

- Lazy load heavy dependencies
- Use streaming for large file operations
- Implement pagination for list endpoints (max 100 items)
- Add database indexes for query filters
