# DB
There's 3 different SQLite DBs in here:
- `dev.db` -> The version for development, already with most of the data you may need
- `minimal.db` -> Another for version for development, but with less data, allowing you to run seeds ou test more by yourself
- `prod.db` -> More complete, you can use to test a more realistic environment

---

All databases uses **TypeORM** to access

To change between each db:
  - Change the env variable `DB_PATH`
  - Or change the `NODE_ENV`

Using **.db** files, you can deploy this application in any server without having to handle migrations, backup or anything else. As simples as a file, just like any other 
