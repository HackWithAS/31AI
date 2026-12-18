# 31AI V15 — Upgrade and setup

## What changed

- Daily chat: more English, Hindi and Hinglish responses, natural shorthand, simple planning, clarifying follow-ups, and short recall within the current chat. Math and exact trained topics still work. This is an improved local engine, not a Gemini/ChatGPT model; it does not invent live facts or schedule reminders.
- UI: actual email and display name under the side-bar account button. **Edit display name** writes to Firebase Auth. **Settings** contains appearance, light/dark, chat limits, and automatic web search. Input and confirmation prompts are in-site dialogs, not browser alerts. **Resend verification email** uses the original email/password and includes a cooldown. Google’s own provider sign-in window is unchanged.
- The composer X only appears with an attached note and removes that attachment. Nothing was removed from chat history.
- Guest basics still work for five messages; further messages, file analysis and web search require sign-in. After five minutes idle, home returns without logging the user out. Homepage greetings stay **Hello, नमस्ते, Namaste**.
- The **Web** button opens a dedicated question box; it searches even if the local engine already knows the topic. You can also type `search: photosynthesis`. Turn on **Settings → Automatic web search** if you want eligible unknown questions looked up automatically. A verified account and consent are required. Private-looking questions, history and note contents are not sent to search providers.
- Results show whether they came from Google search results or Wikipedia, with source links. Wikipedia is a reference fallback, not live news/weather/price coverage. Unavailable search gets a specific error instead of pretending to work.

## Start with Wikipedia, no search-provider key

1. Push the chatbot ZIP contents to the **existing** 31AI repository root. Don't nest the enclosing folder. Keep Vercel root at the repo root, build `node build.cjs`, output `public`.
2. In Firebase project `ai-31-ad`, enable the intended sign-in methods and add the exact Vercel hostname under **Authentication → Settings → Authorized domains**. Use a real verified test account; V15 includes the resend button if an email link didn't arrive.
3. In Vercel **Settings → Environment Variables**, set `FIREBASE_PROJECT_ID=ai-31-ad` (use your own project ID instead if you changed Firebase projects). Redeploy. Verified users can then use the server's rate-limited Wikipedia fallback without Serper or Redis. If the server is unavailable, the browser can try Wikipedia directly after consent; it sends no Firebase token or cookies and doesn't save anything for owner review.
4. Sign in and try **Web → `photosynthesis`**. Open at least one source link. Then try a time-sensitive question so you can see the difference between reference search and broader web results.

## Turn on Google results and the owner review queue

Set these on the **chatbot project's Vercel server** and redeploy. Never put credentials in GitHub, the browser, or chat.

| Variable | Value |
| --- | --- |
| `FIREBASE_PROJECT_ID` | `ai-31-ad`, the same Firebase ID as the app’s configuration |
| `SERPER_API_KEY` | Your Serper key, used for broader Google results |
| `UPSTASH_REDIS_REST_URL` | Your Upstash Redis HTTPS REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | A server-only Redis token that can write to this database |
| `ADMIN_FIREBASE_UIDS` | Your verified Firebase **user UID** from **Authentication → Users**, not your email or display name. Multiple owners may be comma-separated. |

No Serper key? Wikipedia still works. No Redis? The chatbot still works, but the server cannot save review entries or published Q&A. Google search requires Redis for rate limits. No admin UID? The owner console refuses private access.

## Use the owner console

- On the chatbot deployment, open **`/owner/`**. Alternatively, deploy the separate Owner Site ZIP. It includes its own static page and API. Use the **same** Firebase project and Redis instance in both deployments, and add the standalone hostname to Firebase Authorized domains.
- **Review Queue** shows eligible filtered source excerpts. Durable candidates are intentionally narrow: a generic stable educational topic, corroborated excerpts from two independent vetted domains, no personal-looking data. One search may return useful results without producing a candidate. Wikipedia fallback does not create review entries. Private conversations and account emails are not collected for review.
- Edit/approve or reject candidates. In **Knowledge**, add a manual Q&A, save drafts, edit, publish or unpublish. Once approved and published, the answer becomes available to the chatbot for the same question (ignoring punctuation/case); allow up to about a minute after the app last refreshed. Draft and pending entries aren't part of the public answer endpoint. Nothing is silently added to shared training. The local Training Studio is still separate (`node train.cjs`) and remains excluded from public builds.
- Only the allowlisted Firebase UID can view candidates or change published knowledge. The console page is reachable, but its data and actions are not public. This panel controls online knowledge, not arbitrary repository files or Firebase project settings.

## Before pushing

V15 was built against existing main commit `64bfc32`. Back up uncommitted edits before copying ZIP contents, and check for any newer changes on main. Then use a clean 31AI checkout:

```sh
git status
node tests/run.cjs
node build.cjs
git diff --check
git add -A
git commit -m "Release 31AI V15"
git push origin main
```

Automated checks cover dialogs, profile editing and web search using simulated accounts/network, local chat, guest flow, clean builds, and owner authorization. No live Google sign-in, provider credentials, Redis, or production deployment were used to prepare this ZIP. After deploying, test Google/email sign-in, a real search, and owner publishing with a safe sample Q&A before relying on it. No Firestore rules changed from V14.
