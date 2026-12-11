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



# Testes
Para rodar todos os testes
```
yarn test
```

Nesta solução, você encontrará alguns testes dentro de `src/tests`

`src/tests/services`: Pasta com helpers para os testes, como métodos para fazer login, iniciar partida...

---
Sugestão: Use arquivos .http para treinar testes e2e

---

`test-setup.ts` -> Aqui, você encontrará o setup
Todos os testes devem se parecer com isto:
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
