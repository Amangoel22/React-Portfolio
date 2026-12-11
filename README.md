# 🌐 Aman Goel Portfolio

Welcome to my personal portfolio website! This project showcases my work, technical skills, experience, and projects as a Full-Stack Developer.

## 🚀 Live Website

**Visit here:** [Live](https://react-portfolio-d0au.onrender.com/)

Feel free to explore the code, and if you have any feedback or suggestions, I'd love to hear them!

## Aman in Motion

The `codex/aman-in-motion` branch replaces the frontend with a React and TypeScript portfolio. The illustration in `frontend/public/aman.png` is an original rendering based on the existing profile photograph. Its pupil positions are tied to the 1254 × 1254 viewBox in `Story.tsx`.

### Local development

Use Node 22.12+ and npm. From the repository root run

```sh
cd frontend
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open [the local site](http://127.0.0.1:5173/). Run `npm run typecheck` for TypeScript and `npm run build` for the production output in `frontend/dist`.
Run `npm run format` to format frontend source and configuration with Prettier, or `npm run format:check` to verify formatting without changing files.

### Frontend maintenance

- `src/main.tsx` loads bundled fonts, reduced-motion preferences and styles.
- `src/App.tsx` controls the navigation, theme, desktop scrolling, cursor and drawn route. Keep section IDs aligned with the chapter index. The route measures the name, portrait, rail, projects, workbench and paper after layout changes.
- `src/Story.tsx` contains the draggable hero props, eye movement, scrapbook and journey. Selecting a timeline station scrolls to its place in the sequence.
- `src/data/portfolioData.ts` contains the project links, work history, education, credentials and personal details. Images resolve under `frontend/public`. Give every project a unique ID.
- `src/Projects.tsx` and `src/projects.css` define the six featured scenes and the five playground demos. When reordering project data, update the corresponding `studies` and `arcade` indexes. Add a scene, a hover and focus animation, and a dialog demo for each new featured project.
- `src/Collection.tsx` and `src/collection.css` own the skill drawers, trophy shelf and certificate views. The `matches` map uses project titles. Keep the shelf icons and labels in the same order as `achievements`.
- `src/UI.tsx` provides the native dialog for projects and certificates. `src/Letter.tsx` and `src/letter.css` handle the contact form, social links and send animation.

### Interaction checks

1. Open the home page on both a phone and a desktop. Try the theme switch, the section index and the draggable props. Move the pointer across the portrait, then scroll to About. Flip the photo and switch between Developer, Writer and Gamer.
2. On desktop, select a station or scroll to advance through the timeline. On phones, tap a station to update the ticket, then scroll the page normally.
3. Hover over or focus each featured project, then activate it. Try the DeepTrace comparison, Deadline Zero timer, Convene checklist, AeroSafe takeoff, complaint workflow and portfolio archive. Escape should close the dialog and restore focus.
4. Play the memory and sequence games, scrub the sample price chart, adjust the air quality slider, and drag or tap a shirt to add one item. The project previews and playground run in the browser with illustrative data. The frame comparison uses a visual filter. The project links open the original applications where available.
5. Select a sticky note to pin or unpin a skill. Follow a related project, hover over or focus a trophy, swipe the certificate deck left or right on phones, and check **Fan**, **List** and **Inspect**. Use the arrow buttons for keyboard navigation through the deck.
6. Enable reduced motion in the operating system and reload. Check that navigation, the skill picker, demos and certificates remain usable without automatic movement.

The playground shows each selected project's description above its demo. **View project image** swaps the demo screen for the saved screenshot, and **Back to game** restores the demo. Selecting another project also restores its demo. Skills appear as sticky notes on a pin board. Clicking one toggles its pin and shows related work. Trophy icons turn on hover or keyboard focus while their detail updates. Certificate cards use a dark backing when the dark theme is active.

### Contact form and tests

The default endpoint is `https://react-portfolio-backend-nge7.onrender.com/contact`. Submitting the form sends a real JSON POST with `name`, `email` and `message`. The paper folds while the request is pending. The plane launches after a successful HTTP response with `{"success":true}`. On failure or a 45-second timeout, the draft remains available for retry.

For local end-to-end development set `VITE_CONTACT_URL=/contact` in `frontend/.env.local` and restart Vite. The development proxy forwards that path to `http://localhost:5000`. The existing Express backend needs a PostgreSQL `DATABASE_URL` and a `messages` table with `name`, `email` and `message` columns. From `backend/`, install dependencies with `npm install` and start it with `node server.js`.

Run `npm test` in `frontend/` to exercise confirmation, duplicate submissions, draft retention and retry with mocked responses. Run `npm run build` before deployment, then `npm run preview` to inspect the generated site.

<details>
<summary>Hero illustration source and generation prompt</summary>

The built-in image generator used the existing profile photograph as the likeness reference. The transparent result is saved at [frontend/public/aman.png](frontend/public/aman.png). If replacing it, align the eye overlay in `Portrait` with the new illustration.

> Use the supplied profile photograph only as likeness reference for Aman, a young Indian developer. Make a single ORIGINAL bespoke editorial mascot illustration, square transparent cutout, no background at all, no circle behind him. Waist-up view: this cheerful young man leaning over an open warm off-white chunky sticker-covered laptop, facing the viewer with a cheeky smile, one hand giving a friendly peace sign beside his face on the viewer's RIGHT, other hand at the keyboard. Big expressive head, medium warm brown skin, thick swept dark quiff hair, very short neat beard and moustache like reference, big circular thin black eyeglasses instead of sunglasses, big clear white cartoon oval eyes with tiny simple black circular pupils looking straight ahead (eyes will be animated), two expressive eyebrows. Bright vermilion orange red hoodie with simple folds. Laptop front lid facing us tilted slightly, two or three playful vinyl stickers like a yellow smiley, lavender lightning bolt, black code angle brackets. Visual language of high-end contemporary indie screenprinted skate posters, confident variable-width rich black ink contour and chunky graphic black shadows, beautiful dense analog halftone stippling in shadows, warm cream highlights. Clean graphic limited palette. Large silhouette, strong diagonals, dynamic pose and oversized hand, very approachable and clever personality. No extra props, no ground or table, no floating objects, no additional characters, no text or lettering. Entire art inside frame with a little breathing room on all sides, bottom cropped flat at base of laptop.

</details>
