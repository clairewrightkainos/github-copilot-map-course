# Security Review

## Findings

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🔴 CRITICAL | exercises/exercise-8/starter/review-target.ts | 27-30 | Arbitrary code execution via eval of attacker-controlled input | 10/10 |
| 2 | 🟠 HIGH | exercises/exercise-8/starter/review-target.ts | 21-24 | SQL injection from direct string concatenation | 10/10 |
| 3 | 🟠 HIGH | exercises/exercise-8/starter/review-target.ts | 33-36 | Unsalted MD5 password hashing | 10/10 |
| 4 | 🟠 HIGH | exercises/exercise-8/starter/review-target.ts | 12-13 | Hard-coded live API credential | 9/10 |
| 5 | 🟡 MEDIUM | exercises/exercise-8/starter/review-target.ts | 42-45 | API credential disclosure through application logs | 10/10 |
| 6 | 🟡 MEDIUM | exercises/exercise-8/starter/review-target.ts | 37-40 | Missing bounds validation for array index access | 9/10 |

## Remediation

1. Remove `eval()` and use a restricted expression parser or allowlist implementation.
2. Replace SQL string concatenation with parameterized queries or prepared statements.
3. Replace MD5 with a deliberately slow password KDF such as Argon2id, bcrypt, or scrypt, using unique random salts.
4. Remove the hard-coded credential and load it from a secure secret store or environment configuration.
5. Remove credential-bearing log statements and rotate the exposed credential.
6. Validate that `index` is an integer within the array bounds and return or throw a defined error for invalid input.
