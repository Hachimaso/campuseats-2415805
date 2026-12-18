# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

* **Tools used:** None
* **What I asked:** What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2

* **Tools used:** Gemini
* **What I asked:** What I asked for: to find a problem with why my UI isn't running
* **What I kept or changed:** What I kept, changed or rejected, and why: Everything, I typo'ed something and the AI pointed it out.

## Week 3

* **Tools used:** Gemini
* **What I asked:** What I asked for: to find a problem with my code and website error and ask for suggestions
* **What I kept or changed:** What I kept: Its suggestion to create a new .jsx file for my personal feature. What I changed: The way my code is formatted, written

## Week 4

* **Tools used:** Gemini
* **What I asked:** I asked Gemini to help me debug a component for its error and assist me find a way to link "Today's Special" display to its vendor.
* **What I kept or changed:** I kept its suggestion of how the code should be as it is more organised. The AI didn't get anything wrong—but it recommends a code longer than it is necessary.

## Week 5

* **Tools used:** Gemini
* **What I asked:** I asked Gemini to assist me in implementing my personal feature to only show in a logged in state
* **What I kept or changed:** I kept its suggestions and its way of implementation. I managed to figure out how to shorten the AIs implementation to avoid making the code too complicated

## Week 6

* **Tools used:** Gemini
* **What I asked:** I asked Gemini to assist me in navigating the firebase firestore console which I am confused of its role
* **What I kept or changed:** It helped me understand the firebase better and how we can directly see the data through it

## Week 7

* **Tool(s):** Gemini
* **What I asked:** I asked Gemini again to assist me with navigating the firestore console for the update rules and publishing it
* **What I kept or changed:** It also helped me tested the rules playground as I was completely confused by how it works

## Week 8

* **Tools used:** Gemini
* **What I asked:** I asked for guidance on using React DevTools to profile re-renders, setting up and writing tests with Vitest and React Testing Library (including my Daily Special countdown test), fixing build/test errors (`useCart` import, missing `build` script, and `ReferenceError: values is not defined`), and deploying the app to Firebase Hosting.
* **What I kept or changed:** I kept the `memo`, `useCallback`, `useMemo`, and `React.lazy` optimizations, the `src/validation.js` and `src/features.js` pure functions with their unit/component tests, and the `firebase.json` SPA rewrite configuration. I adjusted `MenuItemCard.test.jsx` to mock `useCart` so it matched how my component handles cart actions.
* **One thing the AI got wrong:** The AI's initial `MenuItemCard.test.jsx` passed an `onAdd` prop instead of mocking `useCart`, which caused all three tests in that file to fail until I updated the test to mock the hook.
