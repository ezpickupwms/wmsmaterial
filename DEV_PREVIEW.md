# WMS Material — DEV Preview

- Branch: `dev`
- Source feature commit: `a1100a8f89336ffaf61ed9b4da99cefe05d9cb74`
- DEV safety commit: `97391589cf15506cf3b6e46f7f4718ebc36a52fd`
- Status: prepared for GitHub Pages; Pages source still needs to be selected in repository settings.

## Preview behavior
- Uses the DEV branch frontend, including the updated production-capacity calculation based on Available stock (not Available minus Safety Stock).
- Reads data from the currently configured Apps Script Web App.
- Login and GET data loading remain enabled.
- All non-login POST actions are blocked on `ezpickupwms.github.io/wmsmaterial/` to prevent edits, stock movements, sales confirmations, PO approvals, or other production mutations.
- No backend source or production Vercel deployment is changed by this DEV branch.

## Publish this branch to GitHub Pages
In the repository, open **Settings → Pages → Build and deployment**:
1. Select **Deploy from a branch** as the source.
2. Select branch **dev** and folder **/(root)**.
3. Save. GitHub Pages will publish this branch at the repository's Pages URL.

Changing the Pages source changes the GitHub Pages site for this repository only. The Vercel production project and its production domain are separate.
