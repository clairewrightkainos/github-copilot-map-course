# Copilot Coding Standards

## TypeScript and Naming

- Use strict TypeScript and explicit types at module boundaries. Never use
  `any`; prefer precise types, generics, or `unknown` followed by narrowing.
- Use camelCase for variables and functions, PascalCase for types, interfaces,
  classes, and components, and SCREAMING_SNAKE_CASE for true constants.
- Use descriptive, intention-revealing names. Prefer `filterActiveUsers` over
  `filterUsers` or abbreviations unless the abbreviated term is established in
  the codebase.
- Prefer small, single-purpose functions and pure transformations. Use `const`
  bindings and immutable data instead of mutating objects or arrays in place.
- Add JSDoc comments to every function and method, including private and
  exported functions. Document parameters, return values, and thrown or
  returned errors. Where a JSDoc comment would only repeat an obvious function
  name and signature, keep it concise.

## Error Handling

- Handle errors explicitly. Never swallow an exception or catch an error only
  to log and continue; preserve context and return or surface a meaningful
  failure.
- Validate external input at trust boundaries, including HTTP request bodies,
  environment variables, CLI arguments, and API responses.
- Do not expose secrets, stack traces, or internal implementation details in
  client-facing error responses.
- In HTTP handlers, use the existing JSON `{ "error": "message" }` shape and
  correct status codes: `400` for invalid input, `404` for missing resources,
  and `204` for successful deletion with no response body.

## Comments and Documentation

- Keep comments concise and useful. Explain _why_ a non-obvious decision exists;
  do not restate what the code already clearly does.
- Update directly related README or API documentation whenever behavior,
  configuration, or public interfaces change.
- Never add comments that claim code is AI-generated or that hide TODOs for
  unresolved product decisions.

## Currency and Data Formatting

- Represent monetary values in integer pence in TypeScript APIs and data
  structures. Do not use floating-point numbers for money calculations.
- Format GBP values as a pound sign followed by exactly two decimal places,
  for example `£12.34`, `£0.00`, and `£1.05`.
- Include currency symbols only in presentation or user-facing output; keep
  stored and transported amounts as integer pence or documented decimal data.
- Format numbers consistently for the user's locale only at rendering time;
  do not silently round or alter an underlying amount.

## Testing

- New behavior must include focused tests using `node:test` and
  `node:assert/strict`, following the existing test conventions in each starter.
- Cover the happy path plus relevant edge cases, invalid input, and empty or
  missing resources rather than testing implementation details.
- Run the smallest relevant typecheck or test command after a change, then
  report exactly what was and was not verified.

## Security and Quality

- Follow the repository guardrails: never commit secrets or PII, validate
  untrusted input, and avoid sensitive data in logs or error messages.
- Always review generated changes for correctness, security, maintainability,
  licensing, and unintended behavior before considering the task complete.
- Make the smallest complete change that satisfies the requirement and preserve
  existing behavior outside the requested scope.