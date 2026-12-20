# GfG x VIT-AP (React + Vite)

npm install
npm run dev

npm run build writes the hostable site to dist/.
Challenges: src/data/challenges.json. New features: src/features.jsx.

Development mode: with npm run dev, add ?dev to the URL to open all 25 days.
Code runs in a Web Worker with a 3 s limit. That is not a secure sandbox: real scoring needs a server-side judge.
Join form: nothing is submitted; connect a form service or API in src/App.jsx.
