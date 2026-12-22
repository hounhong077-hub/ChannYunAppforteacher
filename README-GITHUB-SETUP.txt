CYIS Attendance — New GitHub Pages Project
============================================

This is a clean repository-ready website package for CYIS Attendance.

Included:
- index.html: existing CYIS portal design and Apps Script iframe login/dashboard.
- manifest.json: installable PWA metadata, with GitHub Pages-relative paths.
- sw.js: service worker with versioned cache.
- Transparent PNG icons made from the latest CYIS logo uploaded by the school.
- Install guide does NOT auto-open when users visit the URL.
- A small “＋ Install CYIS” button appears on phones only; tapping it opens installation instructions.
- Desktop users do not see the install button or installation popup.

Apps Script dashboard URL retained:
https://script.google.com/macros/s/AKfycbx0MtdOgkwduFvvg2IvjfEQDIdpgOk3ahmxEEt9A6pBmDezf5rsYB0BP5MlKJtsFBJV/exec

Create a NEW GitHub repository:
1. GitHub → New repository.
2. Give it a name, e.g. CYIS-Attendance-Portal.
3. Create the repository.
4. Extract this ZIP.
5. Upload ALL files from this ZIP directly into the repository root (same level as index.html).
6. Commit changes.
7. Repository Settings → Pages.
8. Under Build and deployment, choose “Deploy from a branch”.
9. Select branch “main” and folder “/(root)”, then Save.
10. Wait for GitHub Pages to publish and open the URL shown in Settings → Pages.

IMPORTANT:
- Upload files directly into the publishing root. Do not put them inside another folder such as public/ or a second nested project folder.
- Because this is a GitHub Pages project, relative paths (./...) are already used for icons, manifest, and service worker.
- If the repository is named CYIS-Attendance-Portal, the URL is normally:
  https://YOUR-USERNAME.github.io/CYIS-Attendance-Portal/
- Replace YOUR-USERNAME with your GitHub username.
- The Apps Script backend is not modified.

iPhone:
1. Open the GitHub Pages URL in Safari.
2. Tap Share → Add to Home Screen.
3. Check that the CYIS logo is shown, then tap Add.
4. If an old shortcut exists, remove it first and add it again.

Android:
1. Open the GitHub Pages URL in Chrome.
2. Use the Install CYIS button or Chrome menu → Install app.

Icon note:
The provided PNG files preserve transparency as requested. Browsers and mobile operating systems may apply their own app-icon masks or background treatment.


UPDATE — 22 December 2026
-------------------------
This package points to the latest Apps Script deployment supplied by the school.
The service worker cache has been upgraded to v12 and uses network-first loading for
the GitHub Pages document so new portal changes are not hidden by an old cached index.

After uploading these files, commit the changes and wait for GitHub Pages to publish.
On iPhone, close the old CYIS Home Screen app/browser tab completely, then reopen the
GitHub Pages URL. If the old screen persists, remove the old Home Screen shortcut and
add the site again from Safari after opening the updated URL.
