# UX Detective

A short learning game. Inspect a fictional screen, find what trips people up and name the usability heuristic it breaks.

**[Play it live](https://elpiro.design/lab/ux-detective/)**

![UX Detective: a fictional screen with parts to inspect and the steps to solve the case](docs/screenshot.png)

## The problem

Usability heuristics are easy to read and hard to apply. They stick better when you find the problem yourself.

## Who it is for

Product, design and engineering people who want to practise. There are ten roles, such as Project Manager, Scrum Master and Developer, each with five cases, plus an everyday set with one case for each heuristic.

## How it works

1. Pick a role and read the case: a product, a task and a frustrated user.
2. Click the part of the screen that causes the problem.
3. Name the heuristic it breaks.
4. Compare the screen before and after the fix, and see a way to test it with users.

## Key decisions

| Decision | Why | Trade-off |
| --- | --- | --- |
| Cases by role | People practise on tools they know | More content to maintain |
| Fictional screens | No real company software is shown | Less realistic than live products |
| A second defensible answer earns a point | Real problems often break more than one heuristic | Scoring needs more explanation |
| Every answer gets an explanation, a fix and a test idea | A heuristic review is a guess until users confirm it | More to read after each case |

## Limits

- Heuristics help you spot likely problems. Only research with real users confirms them.
- Each case names one best fit, which is a judgement.
- Your score lives only on the page. Reloading starts over.
- I have no user data to report.

## What I would test next

Whether players can name the heuristic in a new screen without the cheat sheet.

## Credits

The heuristics are Jakob Nielsen's [ten usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/). The descriptions are in my own words.

## Built with

Plain HTML, CSS and JavaScript, no framework and no dependencies. I built it with AI assistance (Claude Code): I set the problem, scope and limits, and reviewed the result.

## Run it

Open `index.html` in a browser. To run the content checks you need Node.js 20 or newer:

```sh
npm test
```

The checks confirm that every case has a problem to find, an explanation, a fix, a test idea and a redesigned screen.

## Copyright

© 2026 Ellie Piroozi. All rights reserved. The code is here to read and review; please [ask me](https://elpiro.design/contact/) before reusing it. Fonts and icons keep their own licences, see [THIRD_PARTY.md](THIRD_PARTY.md).

---

Made by [Ellie Piroozi](https://elpiro.design). Looking for (AI) Product Manager, Product Owner, AI Enablement or Scrum Master roles. [LinkedIn](https://www.linkedin.com/in/elnaz-piroozi-elliep007)
