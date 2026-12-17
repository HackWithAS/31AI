# 31AI V12 | Vercel

1. Save any local custom knowledge before replacing the V11 source. Push the contents of this extracted ZIP to your GitHub repository, including build.cjs, vercel.json, and the entire frontend folder. GitHub must show these files in the same directory. Do not upload the ZIP itself.
2. In Vercel use the existing project. Select the directory containing vercel.json as Root Directory. Use Other as the framework. Turn off old command overrides. The included vercel.json uses node build.cjs and outputs public. No npm install or Python server is needed.
3. SITE_URL is optional. Remove broken values or use the exact production HTTPS origin. V12 accepts a bare hostname, handles malformed values and tries VERCEL_PROJECT_PRODUCTION_URL then VERCEL_URL. If none is available it skips absolute SEO links and the sitemap. To restore those, set SITE_URL and redeploy. Keep auto-exposure of Vercel system environment variables enabled if relying on them.
4. Deploy the latest commit. If there is still an error, look above the final exit code in Build Logs. MODULE_NOT_FOUND for build.cjs means the command is running in the wrong folder or the file was not pushed. Check for missing frontend files and exact letter case. Share the first error and surrounding lines without private environment values.
5. The same Firebase config and Firestore rules are included. No changes to rules from V11. Keep the original domain for saved browser profiles. If using a different domain check Firebase authorized domains.

## Alternative static ZIP
Use 31AI-v12-static.zip by itself in a separate empty repository or directory. Do not combine the packages. Select Other and the folder containing index.html as the root. Clear the old build command by turning Override on and leaving the field blank. Set output directory to a single dot. No build.cjs is needed. This fallback has the app, widget and support site. It omits local authoring tools, tests and hostname-dependent SEO files.

## Appearance
Use Appearance below chat history for Cobalt, Graphite or Copper. The moon button toggles dark mode. Full and Reduced motion are remembered in this browser. Your system preference for reduced motion is respected.
