# Form & Grain — Furniture Portfolio

A responsive, static furniture portfolio built with HTML, CSS, and vanilla JavaScript. No runtime dependencies, database, paid APIs, or backend required.

## Preview

Run `npm run dev`, then visit http://localhost:3000.

## Deploy to Vercel

1. Push this folder to your GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Choose **Other** as the framework preset. The included `vercel.json` sets `npm run build` as the build command and `dist` as the output directory.
4. Deploy. No environment variables are needed.

You can also run `npm run build` and deploy the `dist` directory to any static host. This project uses only static files and fits static hosting requirements; hosting eligibility and limits depend on your Vercel plan.

## Personalize before presenting to clients

- Replace the sample **FORM & GRAIN** brand and studio description in `index.html`, including the page title, description, footer, and favicon.
- Replace every `hello@example.com` with your real business email. Contact links open the visitor's email app; no message is submitted through a server.
- Replace the four illustrative concepts with actual completed projects. Update the project cards in `index.html` and matching descriptions in the `projects` array in `script.js`.
- Replace reference photographs in `assets/` with photographs you have permission to use. Update image alt text to describe the actual work.
- Confirm the service and process descriptions reflect your business. There are no fabricated awards, testimonials, client names, or completion statistics.
- Remove concept labels/disclosures only after replacing all illustrative work with real projects.

## Features

Responsive layouts, mobile navigation, project category filters, accessible project dialogs with keyboard dismissal, service accordions, email enquiry links, reduced-motion support, and local image assets.

Fonts are requested from Google Fonts, with local system fallbacks. All photography is stored locally, so displaying images does not depend on a third-party image service.

## Reference photography

Downloaded from Unsplash for demonstration; these images do not depict this sample studio's work:

- `living-room.jpg`: https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- `lounge.jpg`: https://images.unsplash.com/photo-1616486338812-3dadae4b4ace
- `bedroom.jpg`: https://images.unsplash.com/photo-1615874959474-d609969a20ed
- `dining.jpg`: https://images.unsplash.com/photo-1617806118233-18e1de247200
- `detail.jpg`: https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85
