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
- Will return the question answer (for debug, don't run with this in production)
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



# Comandos
- Uma lista de comandos que você pode usar

Iniciar em modo de desenvolvimento
```
yarn dev
```

## Seed
#### Seed de Questões
Para adicionar 200 questões pré-montadas (metade em inglês e metade em português)
```
yarn seed-questions
```
Atenção: Se já existirem questões no banco de dados, o seed não será executado

---
#### Seed - Matches
Este comando criará alguns jogadores e tentará algumas partidas, populando o jogo completo
```
yarn seed-users
```
- Todos os jogadores terão a senha `12345`
- MUITO IMPORTANTE: O servidor deve estar rodando localmente, inicie com `yarn dev-seed` para estar no modo correto
- É muito recomendado rodar `yarn seed-questions` antes para criar um pool mínimo de questões

# Comandos especiais
Rode em modo especial (usado no `yarn seed-users`)
- Inicia o servidor localmente
- Retornará a resposta da questão (para debug, não rode com este em produção)
- Outras configurações especiais para permitir o seed usando comandos especiais
```
yarn dev-seed
```
Será útil para popular dados de jogadores ou para debug

---

```
yarn test
```
Roda todos os testes do projeto
