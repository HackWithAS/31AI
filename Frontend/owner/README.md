# 31AI Owner Console

The owner workspace is a separate responsive website at `/owner/` in a normal 31AI Vercel deployment. Its HTML is public; the actions and pending queue are **private**, enforced by the authenticated backend. A menu label or a hidden page is not the security boundary.

## First setup

1. Deploy the matching 31AI project (including `api/knowledge.js` and its search/storage helpers) to Vercel.
2. Set the required search/review configuration in Vercel. Use the same Firebase project as the deployed chatbot; keep Redis or search provider credentials in server environment settings, not in browser files. Configure `ADMIN_FIREBASE_UIDS` with your actual Firebase **user UID**, not your email, displayed name or an API key. Get the UID from Firebase Console → Authentication → Users. Redeploy after changing Vercel variables.
3. Enable Google and/or Email/Password in Firebase and add the exact owner site hostname to Firebase Authentication Authorized domains. Email users must verify their email using the chatbot first; owner signup is not offered.
4. Open `/owner/`, sign in, and check that a different signed-in user receives the “not on the owner allowlist” error. Sign out when you finish.

## What can the owner do?

- **Review queue:** See search candidates that pass automated filters and their source links. Check the sources and write an answer yourself before publishing. Reject entries you do not want.
- **Knowledge:** Write a manual Q&A, save a private draft, edit, publish, or unpublish it. Only a published answer is readable by the public chatbot.
- Source links may point to third parties. The console does not run source text as code and does not collect chat history.

## Separate deployment (optional)

Use `owner/` as the public root (its `index.html` becomes your homepage). Copy the matching chatbot's public Firebase Web configuration to `config.js` **on this same host** so the index's `../config.js` still resolves. Edit “Back to 31AI” to your chatbot URL. Add this new exact hostname to Firebase Authorized domains. Send the owner's API requests **through a same-origin routing rule** for `/api/knowledge` to your own 31AI backend. Do not use a frontend redirect or browser cross-origin fetch; requests include your Firebase session token. Only delegate this rewrite to a backend you control. With no same-origin API routing, use the main deployment's `/owner/` instead.

Local/static hosting can display the layout, but approving, publishing and updating knowledge require the authenticated backend. There are no demo logins.
