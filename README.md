# 31AI V15

Start with [V15 setup and deployment](V15-SETUP.md). For the separate search-review and knowledge website, see [31AI Owner Console](Frontend/owner/README.md). V14 and V13 notes below are historical.

---

# 31AI V14 update

See [V14 setup and checks](V14-SETUP.md) for guest limits, verified sign-in, optional public web search, microphone behavior, and the exact VS Code commands. The V14 files do not add an external language model.

---

# 31AI v13 • HackwithAS

Start here. This is a static personal assistant plus 31.support. There is no AI API, paid inference, server process or npm install. The engine uses curated answers, token matching and small tools. It cannot search the internet, generate arbitrary essays or guarantee accuracy. The app is not deployed by this ZIP.

## 1. Laptop par check karo

Extract the ZIP. Open the folder containing vercel.json in VS Code. Run from that folder in PowerShell.

    python -m http.server 8000 --directory Frontend --bind 127.0.0.1

Open http://127.0.0.1:8000/ for chat, /support/ for help, /admin.html for Training Studio. Keep using your previous localhost address and port if you need V9 local history. Browser storage is scoped to the exact origin. Guest mode works before Firebase setup. You can stop the test server with Ctrl+C.

## 2. Firebase Spark setup

1. Open https://console.firebase.google.com/project/ai-31-ad/overview and check the existing project. Stay on Spark for the zero-cost setup.
2. The Web app config is already in Frontend/config.js. Authentication and Firestore share one Firebase app. Analytics is not initialized.
3. Never add a service account key. If this project already serves another app, merge the 31AI rules with existing rules instead of replacing unrelated permissions.
4. In Authentication → Sign-in method enable Email/Password. Under Authentication → Settings → Authorized domains add localhost, 127.0.0.1 if needed for your chosen local test address and the final Vercel hostname without https:// or paths.
5. Create the default Firestore Database in production mode. In Firestore → Rules paste the complete firestore.rules from this ZIP and Publish. Vercel does not publish these rules. No Realtime Database, Storage, Functions or custom index needed.
6. For a rules check use Firebase Rules Playground. An authenticated UID alice should be allowed to get /users/alice and /users/alice/chats/demo. UID bob and anonymous clients must be denied. Listing users must be denied. Repeat after changing rules.
7. Reload. Select Firebase account, enter display name, email and a unique password of at least eight characters, then Signup. Check “Who am I?” and “Who created 31AI?”. Wait for “Saved to Firebase” before closing. Test login on another device with the same email, then a second account to confirm separation. Reset password sends a Firebase email.

Cloud mode uses in-memory authentication. Refresh signs you out. History reloads on login. One editor at a time per account. If a save conflicts or fails, export unsaved chats before signing out. Log in again to read the latest saved revision. No background live merging. Firebase mode stores display name in Auth, chat settings and a revision at users/{uid}, and a separate JSON document per chat. Each login reads the manifest and saved chats. Each save uses a transaction. Check Firebase usage frequently. Spark has quotas. A public signup form can attract abuse. Consider email verification and App Check before wide promotion.

V9 local profiles remain browser-only and unencrypted. Guest, local and Firebase records are separate. Reserved guest and __proto__ usernames are blocked. A V9 local profile cannot automatically become a cloud account. Export needed conversations before migration. Chat limits default to 50 chats and 100 messages including replies and the initial welcome entry. Cancelling the prompt prevents deletion. Lowering limits removes excess oldest data on confirmation. Exported files are outside this cleanup.

## 3. Vercel deployment

1. Push this extracted project to your own private GitHub repo. Include Frontend, build.cjs, vercel.json and firestore.rules. Never push a service account or a .env file.
2. At https://vercel.com/new import that repository. Choose Other, root directory containing vercel.json, build command node build.cjs and output directory public. No package installation needed. Use Hobby for a personal non-commercial project within its limits.
3. Deploy. Set SITE_URL in Vercel Project Settings → Environment Variables to the final production https URL without a path, then redeploy. The build also checks VERCEL_PROJECT_PRODUCTION_URL. Add the hostname to Firebase Auth. Use only a domain you control.
4. Verify /, /about.html, /support/, /robots.txt and /sitemap.xml. The build excludes admin tools, tests and Firestore rules from public files. The production app runs while your laptop is off subject to host availability.
5. Verify your site in https://search.google.com/search-console/ and submit sitemap.xml. SEO includes canonical URLs, description, Open Graph, JSON-LD and public help/about pages. The sitemap contains no private chats. Search ranking is not guaranteed.

## 4. 31.support and the widget

The help center opens in a new tab at /support/. This is a label, not a purchased domain. The site includes searchable articles, troubleshooting, privacy and manual report copying. No ticket is transmitted. For a second Vercel project see the optional 31-support ZIP. Set window.supportURL in Frontend/config.js to the full published HTTPS support address if using that option. A literal custom domain needs ownership and DNS setup.

To embed, replace YOUR-HOST and paste before the host site's closing body tag.

    <script defer src="https://YOUR-HOST/widget.js"></script>

The embedded view is guest chat. A host's CSP or browser storage restrictions can affect it. Use the main site for accounts.

## 5. Train more answers

Read START-HERE.md. Run node train.cjs for direct writes. With a plain static server the editor stores a browser-only draft. Only public content belongs in the knowledge file. The starter library has 314 entries and 2,488 phrases. The local training editor accepts up to 500 entries. Free-form chat is supported through patterns, local history and retrieval. No training data is sent to external AI providers.

## 6. Test and build

With modern Node installed run these from the root.

    node tests/run.cjs
    node build.cjs

Tests include simulated DOM and mocked Firebase transactions. They do not verify a live project, production permissions or rendered phone layout. Check the signup and deletion flows on actual devices before sharing. Only deploy the generated public directory through Vercel. The source directory contains the local editor.

## V11 changes

Keep the original V10.1 backup. This is a complete replacement project with the same Firebase Web config and unchanged firestore.rules. Deploy from this directory. If those rules are already live, no rule change is required. Keep the same Vercel project and domain to preserve access to browser data. No backend folder, Python service, AI model downloads or environment keys are required. Keep any old backend outside the deployment. Check for custom routes and data before retiring an older project.

- Ctrl + K searches chat history. Ctrl + I creates a new chat. Shift + Enter adds a line. On small screens the panel opens from the menu.
- Add notes reads one UTF-8 .txt or .md file up to 250 KB. Type a keyword to find up to three passages or Summarize to extract important sentences. Passage numbers refer to the split text. Remove the file before unrelated questions. Selected excerpts appear in chat history, including cloud history after confirmation.
- Try Compare stack and queue, Explain binary search then Example do, Python Fibonacci code, (1250 + 350) * 0.18 or Convert 1010 from binary to decimal. Code examples are predefined Python snippets, not an execution environment. Available topics include Fibonacci, factorial, prime numbers, palindrome, binary search, bubble sort and reverse string.
