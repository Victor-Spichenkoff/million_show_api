# Challenges 
- Four challenge to simulate real problems in an API. Try to solve them and explore the application
- From the easiest to the hardest

--- 
## .env
- `.env` files should never be included in the repository; you currently have 4 of them present.
- Remove the files using `git rm [path]`.
  - Do not delete the **.env_model.txt** file; it is used for reconstruction.
  - Add these files to your **.gitignore**.
- Commit your changes and push them to your own repository.
- Clone the repository into a different folder and try running it again.
  - This time, you will need to manually create the `.env` file, and it should not be pushed to the repository.


## DTO
- In some endpoints, the response contains sensitive data
  - `[GET] /match`
  - `[GET] /user`
  - `[GET] /user/me`

- Using DTOs, fix that problem
- The entities must not contain any sensitive data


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
  - Occurs when running `yarn seed-users`
  - The logic is located in the file: `src/seeding/userCreation.ts`
- Some rounds return errors:
```
ERROR with BS /match/next: Request failed with status code 400 | Answer the previous question first!

ERROR with james /match/next: Request failed with status code 400 | User has no active match

ERROR match/start: You have already started a match at 11:34 09/11/2026.
```
- This bug increases in proportion to the number of times the `yarn seed-users` command has been run.
- Try to improve the seed algorithm until no errors occurs, while ensuring the current behavior remains unchanged.



# Desafios
- Quatro desafios para simular problemas reais em uma API. Tente resolvê-los e explorar a aplicação
- Do mais fácil ao mais difícil

---
## .env
- Arquivos `.env` nunca devem ficar no repositório, nesse você encontra 4 deles
- Remova dos arquivos `git rm [path]`
  - Não exclua o arquivo **.env_model.txt**, ele é usado para reconstruir
  - Adicione eles ao **.gitignore**
- Realize um commit e suba para seu próprio repositório
- Clone o repositório em outra pasta e tente rodar novamente
  - Desta vez, você deverá criar manualmente o arquivo .env e ele não deve subir para o repositório


## DTO
- Em alguns endpoints, a resposta contém dados sensíveis
  - `[GET] /match`
  - `[GET] /user`
  - `[GET] /user/me`

- Usando DTOs, corrija esse problema
- As entidades devem vir sem nenhum dado sensível


## Cobertura de Testes
- O fluxo principal está muito bem coberto
  - Isso inclui todo o happy path
  - Mas a maioria das alternativas não está coberta

Exemplo de testes pendentes:
  - Listagem e paginação
  - Points
  - Historic
  - Chamadas de fora do site (Deveria bloquear)


## Seed de User e Match
- Existe um bug no seed de usuários e partidas
  - Ocorre ao rodar `yarn seed-users`
  - A lógica está no arquivo:  `src/seeding/userCreation.ts`
- Algumas rodadas retornam erros:
```
ERROR with BS /match/next: Request failed with status code 400 | Answer the previous question first!

ERROR with james /match/next: Request failed with status code 400 | User has no active match

ERROR match/start: You have already started a match at 11:34 09/11/2026.
```
- Esse bug aumenta proporcionalmente ao número de vezes que o comando `yarn seed-users` foi executado.
- Tente melhorar o algoritmo de seed até que nenhum erro ocorra, garantindo que o comportamento atual permaneça inalterado.
