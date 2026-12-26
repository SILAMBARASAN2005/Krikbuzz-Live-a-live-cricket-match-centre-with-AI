# Full process, start to submission

## 1. Set up
Install Node 22.13 or newer. In this folder run:

    npm install
    cp .env.example .env

Edit `.env`. Put your AI provider key in `LLM_KEY` and a current model name in `LLM_MODEL`.

## 2. Run and test
    npm test
    npm start          # open http://localhost:3000
    npm run load       # in a second terminal

## 3. Check by hand
- Sign up, predict the next over, wait for it to finish, see the leaderboard.
- Send 6 chat messages quickly: the 6th is refused. Send an abusive one: it is blocked.
- Ask "who is the top scorer?" and "who will win?" (the second should be refused).
- Turn the network off for 20 seconds, then on: missed balls appear in order.

## 4. Commit and push
Create an empty GitHub repository, then commit in logical steps:

    git init -b main
    git add package.json .gitignore game.js game.test.js && git commit -m "Add match rules and unit tests"
    git add server.js contract.test.js .env.example && git commit -m "Add API, WebSocket hub and contract test"
    git add public && git commit -m "Add mobile web client"
    git add . && git commit -m "Add docs, load test and Dockerfile"
    git remote add origin <your-repo-url>
    git push -u origin main

## 5. Deploy
1. Create a service from the repository on a host that builds Dockerfiles and supports WebSockets (for example Railway, Render or Fly.io).
2. Add the variables from `.env.example`.
3. Attach a persistent volume at `/data` (may need a paid plan).
4. Keep one instance, with sleep turned off.
5. Check `<your-link>/api/health`, then run `npm run load -- <your-link>`.

## 6. Submit
Send the live link, repository link and admin login. Read the Walkthrough section in `README.md` before the call.
