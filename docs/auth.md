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
