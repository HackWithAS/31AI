# 31AI V14: what changed

- Guests can send five basic chat messages on the same browser; the sixth and advanced features (such as file analysis or web search) ask for sign-in. The guest count is local to this browser, not a server-enforced identity limit. Users who clear browser storage can reset it.
- Google sign-in uses the Firebase Google provider. Email sign-up uses a verification link, not SMS or OTP. A verified session persists across refreshes until logout or session invalidation. Cloud chats remain account-scoped. No local-profile records are silently migrated or deleted; export old local profiles using V13 before replacing it if needed.
- After five minutes inactive, 31AI switches to its home screen without logging out or deleting chats. Older chats are in the sidebar.
- The homepage has an original vector 31 mark and floating Hello, नमस्ते and Namaste greetings only, with reduced-motion support. Plain “Hello” gets an English reply.
- Voice dictation inserts recognized text into the composer so it can be reviewed before sending. It requires a browser with Speech Recognition and explicit microphone permission; browser speech processing may be remote. Unsupported browsers can still type.
- The built-in engine, maths, and Training Studio remain. Training Studio remains private and local: use `node train.cjs` and run the tests before committing knowledge changes. Deploys still omit the Training Studio.
- Optional search is a separate feature, not an LLM. After opt-in, eligible low-confidence public questions may go to the search provider. Private-looking questions and attached notes are not sent. Excerpts link to sources and are not represented as fully fact-checked answers. Matching excerpts from distinct qualifying public organizations may be cached in that browser for up to 72 hours. Nothing is automatically promoted to shared training data. Current-news/price/weather queries do not enter this cache.

## Apply the patch in VS Code

Run from the existing repository root, on a clean checkout of the V13 baseline (`c1c04ab`). If you have edits, commit or back them up first rather than forcing a patch over them. Alternatively, use the full ZIP as a standalone copy.

```sh
git switch -c 31ai-v14
git apply --check /path/to/31AI-v14.patch
git apply /path/to/31AI-v14.patch
node tests/run.cjs
node build.cjs
git status
```

On Windows, replace the example patch path with your downloaded file path in quotes. Review the changes and push a preview branch only when ready; nothing has been pushed with this delivery.

## Firebase and Vercel setup

1. In Firebase Authentication, enable **Google** and **Email/Password**, and add the intended preview and production hostnames to Authorized domains. Use existing accounts and check the Google OAuth authorized domain. If a user previously signed up by email, use the original sign-in method if Firebase reports a provider mismatch.
2. As the app owner, deploy the included Firestore rules after reviewing them for the intended Firebase project: cloud chat access now also requires verified email. Do not deploy to any other project by accident. Existing records are not migrated or deleted by the rule change. Use a test Firebase project or test accounts to check new email, an unverified email, a verified email, Google sign-in, refresh, logout and account isolation before production.
3. Keep the Vercel root at the repository root, build command `node build.cjs`, and output directory `public`. Vercel serves the separately located `api/search.js` as a server function.
4. If you want live search, configure `SERPER_API_KEY`, `FIREBASE_PROJECT_ID` (current public project ID: `ai-31-ad`), `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` in the deployment environment. Never put API keys or Redis tokens in the frontend, Git or chat. Search fails closed without configuration; the local engine still works. Quota defaults to eight requests per hour per verified account and 150 per UTC day for the project. For a web-function preview, run the repo via Vercel’s preview/development tooling; a plain static server cannot run `/api/search`.
5. Search, Google sign-in and audio permissions must be smoke-tested on an actual preview with the intended account setup. Automated tests use mocks for provider, quota, email verification, Google login and data sync. No keys were provisioned and no live deployment was made.

## Automated checks

```sh
node tests/run.cjs
node build.cjs
```

The suite includes greeting language, the five-message guest gate, idle home and retained chat state, Google and verification paths using mocked Firebase, privacy and quota checks for optional web search, and the existing V13 calculation/training checks.
