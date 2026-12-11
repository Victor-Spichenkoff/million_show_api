# Auth
`/auth/signin` -> used to log in (get token and other information)

`/auth/signup` -> Used to create an account

Uses **JWT** Token (**Bearer**)
- To login in the swagger, add the token got in `/auth/signin` at the authorization field (don't need to add "Bearer")
- To login using clients, use the token at the header `Authorization` like `Bearer {token}`

## Support
- While building a frontend, you may want to test login and permission, use this:

`/auth/test/login`
- Test if the user is logged in
- The token must be informed
- The token must be issued by the same SECRET defined in .env
- No permission check

`/auth/test/adm`
- All previous checks
- Check if user got adm privileges 



# Auth
`/auth/signin` -> Usado para fazer login (obter token e outras informações)

`/auth/signup` -> Usado para criar uma conta

Usa Token **JWT** (**Bearer**)
- Para fazer login no swagger, adicione o token obtido em `/auth/signin` no campo de autorização (não é preciso adicionar "Bearer")
- Para fazer login usando clientes, use o token no header `Authorization` assim: `Bearer {token}`

## Suporte
- Enquanto constrói um frontend, você pode querer testar login e permissão, use isto:

`/auth/test/login`
- Testa se o usuário está logado
- O token deve ser informado
- O token deve ser emitido pelo mesmo SECRET definido no .env
- Sem checagem de permissão

`/auth/test/adm`
- Todas as checagens anteriores
- Checa se o usuário tem privilégios de adm
