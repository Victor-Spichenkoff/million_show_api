# Commands
- A list of commands you can use

Start on development mode
```
yarn dev
```

## Seed
#### Seed Questions
To add a pre-build 200 questions (half English and half Portuguese)
```
yarn seed-questions
```
Caution: If there's already some questions in the database, it won't seed

---
#### Seed - Matches
This command will create a few players and try a few matches, seeding the full game
```
yarn seed-users
```
- All players will have password `12345`
- VERY IMPORTANT: The server must be running locally, start with `yarn dev-seed` to be in the right mode
- It's very recommend to run `yarn seed-questions` before to create a minimum question pool

# Special commands
Run in special mode (used on `yarn seed-users`)
- Start server locally
- Will return the question answer (for debug, don't run with these)
- Other special configs to allow seed using special commands
```
yarn dev-seed
```
It will be useful for seed players data or debug

---

```
yarn test
```
Run all tests in the project


