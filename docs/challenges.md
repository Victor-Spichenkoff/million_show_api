# Challenges 
- Three challenge to simulate real problems in an API. Try to solve them and explore the application
- From the easiest to the hardest

--- 
## DTO
- In some endpoints, the response contains sensitive data
  - `[GET] /match`
  - `[GET] /user`
  - `[GET] /user/me`

- Using DTOs, fix that problem


## Test Coverage
- The main flow is very well covered
  - This includes all the happy path
  - But most of the alternatives is not covered

Example of pending tests:
  - List and pagination
  - Points
  - Historic
  - Calls from outside the site (Should block)


## User and Match Seed
- There's a bug in the seed of users and matches
- Some rounds return errors:
```
ERROR with BS /match/next: Request failed with status code 400 | Answer the previous question first!

ERROR with james /match/next: Request failed with status code 400 | User has no active match

ERROR match/start: You have already started a match at 11:34 09/11/2026.
```
- This bug increases in proportion to the number of times the `yarn seed-users` command has been run.
- Try to improve the seed algorithm until no errors occurs, while ensuring the current behavior remains unchanged.
