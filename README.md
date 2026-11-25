<h1>Million Show Api</h1>
<h2>An API documented to help frontend developers</h2>
<hr />

<h1>What's this?</h1>
<p>Is's an API build to help developers create their own frontends based on an already made backend.</p>
<p>This API has everything documented and use <strong>swagger</strong> to help understand and create the anything else</p>
<p>You're free to clone an use it to build your own frontend, but you must give the credits explicit on the website/app. Use <strong>Victor Spichenkoff</strong></p>


<h1>Run locally</h1>
Clone the repository

```
git clone https://github.com/Victor-Spichenkoff/million_show_api.git
```
Download the packages

```
npm i
```
Run in development mode
```
npm run dev
```

If you find any bug or has a suggestions, check de issues on GitHub: [issues](https://github.com/Victor-Spichenkoff/million_show_api.git)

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
