# Security Review: Exercise 8 Review Target

**Target:** `exercises/exercise-8/starter/review-target.ts`
**Review date:** 2026-12-10

The security review identified six findings in the deliberately vulnerable
exercise target. The credential value is intentionally not reproduced in this
report.

## Findings

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🔴 CRITICAL | exercises/exercise-8/starter/review-target.ts | 30 | Arbitrary code execution through `eval` | 10/10 |
| 2 | 🟠 HIGH | exercises/exercise-8/starter/review-target.ts | 23 | SQL injection from string-concatenated query | 10/10 |
| 3 | 🟠 HIGH | exercises/exercise-8/starter/review-target.ts | 45 | API credential exposed in application logs | 10/10 |
| 4 | 🟠 HIGH | exercises/exercise-8/starter/review-target.ts | 35 | Unsalted MD5 password hashing | 10/10 |
| 5 | 🟠 HIGH | exercises/exercise-8/starter/review-target.ts | 14 | Hard-coded API credential | 9/10 |
| 6 | ⚪ LOW | exercises/exercise-8/starter/review-target.ts | 39-40 | Missing index validation and bounds checks | 10/10 |

## Impact and remediation

1. **Arbitrary code execution:** `calculate` evaluates its input as JavaScript.
   If attacker-controlled, it can execute code with the application's process
   privileges. Replace `eval` with a parser restricted to the intended
   arithmetic grammar and operators, or reject untrusted expressions.
2. **SQL injection:** `findUserQuery` inserts the supplied name directly into
   SQL, allowing crafted input to alter the query and potentially disclose or
   manipulate records. Use a parameterized query or prepared statement and
   pass the name as a bound parameter.
3. **Credential exposure in logs:** `debugAuth` writes the API credential to
   logs, where it may be accessible to log readers or aggregation systems.
   Remove credential logging, redact secrets from logs, and restrict access to
   any existing logs containing credentials.
4. **Weak password hashing:** Unsalted MD5 permits efficient offline password
   cracking if hashes are exposed. Use Argon2id, scrypt, or bcrypt with a
   unique random salt and appropriate cost parameters.
5. **Hard-coded credential:** A credential embedded in source can be extracted
   from source control, packages, or deployed artifacts. Revoke and rotate it;
   load secrets from an approved secret manager or protected environment
   configuration, not source or build artifacts.
6. **Missing index validation:** Negative, fractional, and out-of-range
   indexes can produce unexpected results instead of a defined failure.
   Require a non-negative integer and define behavior for out-of-range values,
   such as throwing `RangeError`.

## Severity summary

- Critical: 1
- High: 4
- Medium: 0
- Low: 1
