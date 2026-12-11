# DB
There's 3 different SQLite DBs in here:
- `dev.db` -> The version for development, already with most of the data you may need
- `minimal.db` -> Another for development, but with less data, allowing you to run seeds ou test more by yourself
- `prod.db` -> More complete, you can use to test a more realistic environment

---

All databases uses **TypeORM** to access

To change between each db:
  - Change the env variable `DB_PATH`
  - Or change the `NODE_ENV`

Using **.db** files, you can deploy this application in any server without having to handle migrations, backup or anything else. As simples as a file, just like any other 



# DB
Existem 3 DBs SQLite diferentes aqui:
- `dev.db` -> A versão para desenvolvimento, já com a maior parte dos dados que você pode precisar
- `minimal.db` -> Outra para desenvolvimento, mas com menos dados, permitindo que você rode seeds ou teste mais por conta própria
- `prod.db` -> Mais completa, você pode usar para testar um ambiente mais realista

---

Todos os bancos de dados usam **TypeORM** para acesso

Para trocar entre cada db:
  - Altere a variável de ambiente `DB_PATH`
  - Ou altere o `NODE_ENV`

Usando arquivos **.db**, você pode fazer deploy desta aplicação em qualquer servidor sem precisar lidar com migrations, backup ou qualquer outra coisa. Simples como um arquivo, igual a qualquer outro
