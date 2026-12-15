<h1>Million Show Api</h1>
<h2>An API documented to help frontend developers</h2>
<hr />

<h1>What's this?</h1>
<p>Is's an API build to help developers create their own frontends based on an already made backend.</p>
<p>This API has everything documented and use <strong>swagger</strong> to help understand and create anything else</p>
<p>You're free to clone an use it to build your own frontend, but you must give the credits explicit on the website/app. Use <strong>Victor Spichenkoff</strong></p>

If you’re familiar with **NestJS**, you’re in for a treat! There are 4 challenges for you to level up this API yourself. Check them out in `docs/challenges.md`


<h1>Run locally</h1>

Clone the repository (You need to have `git` and `node` in your PC)


```
git clone https://github.com/Victor-Spichenkoff/million_show_api.git
```
```
cd ./million_show_api   
```

The project uses `yarn`, but you can use `npm`

Download the packages
```
yarn install
```
Run in development mode
```
yarn dev
```
The server will start at `http://localhost:2006/swagger`
npm version:
```
npm i
npm run dev
```


If you find any bug or has a suggestions, check the issues on GitHub: [issues](https://github.com/Victor-Spichenkoff/million_show_api.git)

<h1>Game</h1>
<ul>
  <li>It's a game with 16 question, the last one worth 1 million</li>
  <li>Player has some helps, such as universitaries and skip</li>
  <li>At any moment, three's the option to stop and ensure a minimum prize</li>
</ul>

<h1>Structure</h1>
<p>almost everything about a match is made using the <strong>match</strong> controller</p>
<ul>
  <li>/match/start -> initialize. It will block if player has not finished other match</li>
  <li>/match/next -> give the next question</li>
  <li>/match/asnwer/{index} -> used to asnwer a question</li>
  <li>/match/current/question -> give back the current question</li>
</ul>
<p>It also has a historic system</p>

<h1>Key features</h1>
<ul>
  <li>The help <strong>universitaries</strong> has a 13% chance of fail, and a 2% of fail extremely</li>
  <li>Run <code>yarn seed</code> to seed the db with over 200 question</li>
  <li> You can check a few more notes in docs/myNotes, it's what a had used to built the api. It's all in portuguese
</ul>


<h1>Deploy</h1>
<ul>
    <li> The api uses a local db, with sqlite. It's make the deploy much easier
    <li> The feature of clean historic are used at each historic create, due to many limitations in free plans
</ul>



---

<h1>Million Show API</h1>
<h2>Uma API documentada para ajudar desenvolvedores frontend</h2>
<hr />

<h1>O que é isso?</h1>
<p>É uma API desenvolvida para ajudar programadores a criarem seus próprios frontends com base em um backend já existente.</p>
<p>Esta API possui toda a sua documentação e utiliza o <strong>swagger</strong> para facilitar o entendimento e permitir a criação de novas funcionalidades.</p>
<p>Você está livre para clonar e utilizá-la para desenvolver seu próprio frontend, mas deve dar os devidos créditos de forma explícita no site/aplicativo. Utilize <strong>Victor Spichenkoff</strong></p>

Se você conhece **NestJS**, tem uma surpresa! 4 desafios para evoluir essa API você mesmo. Confira em `docs/challenges.md`


<h1>Executando localmente</h1>

Clone o repositório (é preciso ter o `git` e `node` em seu PC)

```
git clone https://github.com/Victor-Spichenkoff/million_show_api.git
```
```
cd ./million_show_api   
```

O projeto utiliza `yarn`, mas você também pode utilizar `npm`

Instale as dependências
```
yarn install
```
Execute em modo de desenvolvimento
```
yarn dev
```
O servidor será iniciado em `http://localhost:2006/swagger`
Versão utilizando npm:
```
npm i
npm run dev
```


Se encontrar algum bug ou tiver sugestões, consulte a seção de problemas no GitHub: [issues](https://github.com/Victor-Spichenkoff/million_show_api.git)

<h1>Jogo</h1>
<ul>
  <li>É um jogo com 16 perguntas, sendo que a última vale 1 milhão</li>
  <li>O jogador possui algumas ajudas, como universitários e pular pergunta</li>
  <li>A qualquer momento, existe a opção de parar e garantir um prêmio mínimo</li>
</ul>

<h1>Estrutura</h1>
<p>Praticamente tudo relacionado a uma partida é gerenciado pelo controlador <strong>match</strong></p>
<ul>
  <li>/match/start -> inicia uma partida. A operação será bloqueada caso o jogador ainda não tenha finalizado outra partida</li>
  <li>/match/next -> retorna a próxima pergunta</li>
  <li>/match/asnwer/{index} -> utilizado para responder a uma pergunta</li>
  <li>/match/current/question -> retorna a pergunta atual</li>
</ul>
<p>A API também possui um sistema de histórico de partidas</p>

<h1>Principais funcionalidades</h1>
<ul>
  <li>A ajuda <strong>universitários</strong> possui 13% de chance de falhar e 2% de chance de falhar drasticamente</li>
  <li>Execute <code>yarn seed</code> para popular o banco de dados com mais de 200 perguntas</li>
  <li>Você pode consultar algumas outras anotações em docs/myNotes. São as anotações que utilizei para desenvolver a API. Todo o conteúdo está em português</li>
</ul>


<h1>Implantação (Deploy)</h1>
<ul>
    <li>A API utiliza um banco de dados local com SQLite, o que torna o processo de implantação muito mais simples</li>
    <li>A funcionalidade de limpeza do histórico é executada a cada novo registro de histórico, devido às diversas limitações dos planos gratuitos</li>
</ul>
