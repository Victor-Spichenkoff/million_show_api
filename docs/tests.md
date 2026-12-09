# Tests
To run all tests
```
yarn test
```

In this solution, you will find a few tests inside `src/tests`

`src/tests/services`: Folder with helpers for the tests, such as methods to login, start match...

--- 
Suggestion: Use .http files to train e2e tests

---

`test-setup.ts` -> Here, you will find the setup
All tests should look like this:
````ts
// context
let app: INestApplication
let server: any
// variables used in tests here
let token: any

beforeAll(async () => {
    const {setupApp, setupServer} = await setupTestApp()
    app = setupApp
    server = setupServer
    
    //test itself
})
````
