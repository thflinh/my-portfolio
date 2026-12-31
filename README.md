# Linh Pham portfolio

Design 7, "Night sky" (see `portfolio_design.md`). There is no build step.

- `index.html`: the page content.
- `styles.css`: all page styles.
- `script.js`: pauses the dotted star path while the sky is off screen.
- `images/sky.svg`: the animated sky background (its swirl and twinkle animations live inside the file).

What the page shows:

- At the top, an animated night sky with one star per entry, in time order by start date, left to right: ML Research (Jun 2025), CYOBot (Sep 2025), Chat Server (Fall 2025), Voice Spot (IRLab, Oct 2025), Mail-Sherlock (Feb 2026) and Spot GPS (PolySec Lab, Jun 2026). Each links to its entry. On phones they zigzag top to bottom in the same order.
- Under the stars, a "View my resume (PDF)" button. It opens `resume.pdf` from this folder in a new tab. Export the one-page version of `master_resume.tex` (`\onepagetrue`) and save it here as `resume.pdf`.
- A sticky bar of section links: Experience, Projects, Education, Skills, Contact.
- Experience and Projects match the resume's sections. Spot GPS and Voice Spot are lab jobs, so they sit under **Experience** (PolySec Lab, IRLab), not under Projects. **Projects** holds only Mail-Sherlock and the chat server.
- Each entry is resume-style: dates on the left (with a constellation drawing for the three starred entries); role, short bullets and a tool line on the right.
- All titles, dates and numbers come from `master_resume.tex`. The bullets are mostly its `\resumeItem` lines. When the master changes, update `index.html` to match.
- Phones (under 760 px wide) get a taller sky with the stars stacked, and the dates move above each entry.
- Visitors who turn on "reduce motion" see the sky without animation.

## Preview

Open `index.html` in a browser.

## Add photos

Put the images in an `images/` folder. Then replace each placeholder, for example:

```html
<div class="photo">Photo of Spot during a test</div>
```

with

```html
<img class="photo" src="images/spot-test.jpg" alt="Spot walking outdoors during a GPS test">
```

The `photo` class keeps the 4:3 frame and crops the image to fit. Use no real emails in the Mail-Sherlock screenshot.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose Add New, then Project, and import the repository.
3. Leave the framework preset as "Other" with no build command, then deploy.

Or, from this folder, run `npx vercel` and follow the prompts.
