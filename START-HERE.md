# 31AI V13 | HackwithAS

## Upgrade once

Use your existing GitHub clone. Keep your .git folder and backup local training changes first. V13 has the same Firebase config and rules as V12. Do not merge Frontend into a second lowercase frontend folder. Use the exact Frontend spelling in Git. A ZIP extracted on its own has no Git remote.

If you need a fresh clone, run these lines and then copy the ZIP contents directly into the cloned folder.

    git clone https://github.com/HackWithAS/31AI.git
    cd 31AI

Open that folder in VS Code. Use a current Node.js LTS version. No npm install. Check git status and review changes before committing. If you have earlier custom lessons, merge their unique entries first. JSON Import replaces the full library after confirmation.

    node tests/run.cjs
    node build.cjs
    git status --short
    git add -- Frontend tests train.cjs README.md START-HERE.md .gitignore
    git diff --cached --stat
    git commit -m "Upgrade 31AI to V13"
    git push origin main

Use the existing Vercel root with vercel.json, build command node build.cjs and output directory public. The training service stays on your laptop. The live app does not need your laptop running. No Python or Firebase rule change is required.

## Teach new answers from VS Code

1. In the project root run node train.cjs. Keep this terminal running only while editing. Open http://127.0.0.1:3131/admin.html locally and check for Connected to Frontend/knowledge.js. Do not expose this training port on a public network.
2. Search first and edit an existing question if needed. Otherwise add one spelling per line, up to 20 variants, and at least one verified English, Hindi or Hinglish answer. Never add private conversations, keys or credentials.
3. Click Save FAQ. A successful save writes to Frontend/knowledge.js. A single previous copy is stored in .knowledge-backup, overwritten at each change. Editing, deleting and importing also write to disk. If another tab saved first, reload before retrying. Old browser drafts are separate. Use Export JSON for extra backups.
4. Refresh http://127.0.0.1:3131/ and test. Press Ctrl+C in the server terminal when finished. For ordinary additions run the following from VS Code.

    git diff -- Frontend/knowledge.js
    git add -- Frontend/knowledge.js
    git commit -m "Teach 31AI new answers" -- Frontend/knowledge.js
    git push origin main

The connected Vercel project needs a successful deployment before visitors get the new version. If the page says Draft mode, reopen the exact 3131 URL. No command automatically pushes changes.

## Examples

Try hlo bhai, kese ho, kya kr rha h, kl exam h, bhai dbms kya h, then eg de, then short me. For another topic try pythn kya h or dbms or sql m diff. Ambiguous matches can be wrong. The assistant cannot fetch live facts.

Math examples include 5!, 2^3, 5C2, (25+5)*3, 1200 pe 18% gst, 300 ka 12%, 2x+5=17, x^2-5x+6=0, 5 km to m, area circle 7, mean 2 4 8, lcm 6 9, 1/2+1/3, sin(30), log(100), SI 1000 10 2, CI 1000 10 2. Use ans * 2 after a numeric answer. Angles are degrees unless you use sinrad, cosrad or tanrad. Use mod for the remainder. Addition/subtraction of a percentage is relative to the preceding amount. Statistics use population variance. Interest uses an annual percentage and time in years. Unit and story problems support selected formats. Most numeric results use floating-point approximations. It is not a full symbolic algebra system.
