# Pathologic2Brasil

An informative website about the game Pathologic 2, built with plain HTML, CSS and JavaScript,
with no framework and no build step. Created around April 2022; the last refactor ended at
the end of 2026.

## Objectives

1. **Learn web development.** Build a cool-looking website about one of my favorite games as
   my first big project in the web development profession, to really learn HTML, CSS and JS.
2. **Run on my old TV.** The site is responsive and has to work on my old
   TV, which runs a Tizen browser. That is why it avoids many modern features (see the rules
   below).

Along the way, I made the pages easier to maintain with a replica of a web component
(`assets/shared/P2B-Template/`), since my TV does not support real web components, and
added an English version of every page (under `en/`) to practice my English.

## Old browser rules

Old browsers don't support some newer features, and some of them even prevent the script
from loading at all. These are the ones I found:

**JS**
- `let` variables
- `` ` ` `` template strings
- `class`
- arrow functions
- `replaceAll`
- `contains`
- `async` / `await`
- `fetch`
- `[""]` as an object property name
- converting a falsy value to a boolean with `!!`
- null/undefined handling with `a?.a`
- the `find` array method

**CSS**
- `display: flex`
- `filter`
- the `:has()` pseudo-class
