# John’s VA + Web Portfolio

A responsive, one-page portfolio built with React, Vite, Tailwind CSS, and local shadcn/ui components. The navigation links to five sections: Home, Services, About, Certifications, and Contact.

## Run it on Windows

Open PowerShell and paste:

```powershell
Set-Location "C:\Users\My Pc\Documents\VA - FREIGHT BROKER\john_portfolio_web"
npm install
npm run dev
```

Then open the local URL printed in the terminal (usually `http://127.0.0.1:5173`). Keep the terminal open while you use the site. Press `Ctrl+C` to stop it. After the first install, you can start it with just `npm run dev` from the project folder.

## Personalize the content

- Update your email address in `src/data/profile.js`. The contact form opens a prefilled message in the visitor’s email app; it does not send through a server.
- Add verified certifications to the `certifications` array in `src/data/profile.js`. Each item can use `name`, `issuer`, `year`, and `detail`.
- Edit the service descriptions and About text in `src/App.jsx` to match your exact experience.

Create a production-ready static build with `npm run build`. Vite writes the site to `dist/`.

## Reusable prompt for future edits

> Update the static portfolio in `C:\Users\My Pc\Documents\VA - FREIGHT BROKER\john_portfolio_web`. Keep the React, Vite, Tailwind CSS, and shadcn/ui setup. Preserve the light orange and dark blue theme, responsive layout, accessible navigation, and the Home, Services, About, Certifications, and Contact sections. Keep my biography and service claims accurate, and do not invent certifications, contact information, or work history. Tell me which files you changed and how to run the site locally.
