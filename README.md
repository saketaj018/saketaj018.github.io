# Saket Kumar · Portfolio

[Open the portfolio](https://saketaj018.github.io/)

React, TypeScript, GSAP and a procedural Three.js character. The hero switches to a rendered fallback on devices without WebGL. Motion can be paused from the header.

## Local build

Run `npm ci`, then `npm run build` and `python -m http.server 8080`. Open http://localhost:8080. Commit the generated dist folder for GitHub Pages. The six dashboard links target the existing projects on the same domain.

## LeetCode data

Practice.tsx reads public solved totals through the Alfa LeetCode API when the page opens, when refreshed manually and every five minutes while visible. The upstream provider may cache results. No LeetCode credentials are used. The browser retains the last valid result. A daily GitHub Actions job also fetches public totals directly from LeetCode and publishes a dated backup to the leetcode-data branch. If a request fails, the page marks cached results as saved totals.
