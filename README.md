# Itzmeruss | Personal VA Portfolio

Static, responsive personal résumé and portfolio. No frameworks, paid hosting, database, or build tools needed.

## Before publishing
- Review the personal information and descriptions in index.html.
- Set CONTACT_EMAIL near the top of script.js to a public professional email. Until then, the contact section says contact details will be added soon. The email link opens the visitor's email app, not a server-side contact form.
- The three portfolio examples are clearly labelled demos. Replace them with authorized work samples when ready. Never upload confidential client records or screenshots.
- The initials graphic is intentional. To use your own profile photo, add profile.jpg beside index.html and replace `<div class="avatar" aria-hidden="true">R<span>.</span></div>` with `<img class="avatar" src="profile.jpg" alt="Portrait of Ross">`. Add `object-fit:cover` to .avatar in style.css.

## Preview locally
Extract the ZIP and double-click index.html. Keep all files together. The optional copy-email button requires a secure context (HTTPS on GitHub Pages).

## Publish with GitHub Pages
1. Sign in at https://github.com and verify your email.
2. Visit https://github.com/new. Create a public repository named YOUR-ACTUAL-USERNAME.github.io. If your username is itzmeruss, name it itzmeruss.github.io. If that repository already exists, use a separate repository such as portfolio.
3. Click Add file > Upload files (or the upload link in a new empty repository). Upload the extracted files themselves, not the ZIP or enclosing folder. index.html, style.css, script.js and favicon.svg should be at the repository root. README.md is optional, as is the included .nojekyll file for this simple site.
4. Commit changes to main. In Settings > Pages > Build and deployment, select Deploy from a branch, choose main and / (root), then Save.
5. Check Settings > Pages or the Actions tab for a successful deployment. Open the URL GitHub shows, typically https://YOUR-ACTUAL-USERNAME.github.io/ or https://YOUR-ACTUAL-USERNAME.github.io/portfolio/ for a project site.
6. Keep HTTPS enabled. To update later, edit the file in GitHub and commit changes to the publishing branch.

GitHub Pages is intended for personal/project sites, including résumés. Do not use it to run an online business, ecommerce checkout or a site primarily facilitating commercial transactions. This package is a personal portfolio, not a storefront. Public repositories expose source files to everyone. Never store secrets in them.

Official instructions: https://docs.github.com/en/pages/quickstart
Publishing: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
Limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
