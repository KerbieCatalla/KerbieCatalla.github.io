# KerbieDavid.dev

## Run it
    npm install
    npm run dev                        # local development
    npm run build && npm run preview   # test the production build

## Edit your content (public/data/)
- profile.json: name, intro, about, education. To show the Resume button, put resume.pdf in public/documents/ and set "resume": "documents/resume.pdf".
- projects.json: [] shows "No projects yet". Copy an entry from projects.example.json. Put pictures in public/images/projects/<id>/ and list them in "images"; the first is the cover.
- skills.json: add or remove entries. "icon" is optional and is a file name in public/icons/.
- contact.json: replace the dummy email and links.

JSON allows no comments or trailing commas. These files are public once deployed.
A technology count appears beside a skill only when the names match exactly.

## Logos and navigation
Each menu item shows its own section. Contact logos appear for links labelled GitHub, LinkedIn or Facebook. The email on the Me page comes from contact.json.

## Publish
1. Create a GitHub repository and push this folder to the main branch.
2. In Settings > Pages, set Source to "GitHub Actions".
3. Check the Actions tab. The site address is shown when the deploy finishes.
Later: edit, commit and push; the site redeploys itself.
