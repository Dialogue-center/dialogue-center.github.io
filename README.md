# Dialogue centre

The Dialogue Center is a non-profit organization dedicated to fostering a culture of dialogue and creating spaces for collaboration among governments, citizens, and the private sector. They believe that mutual dialogue and learning from one another lead to wiser solutions and better relationships. ​

Images are stored in the repo (team portraits in `src/assets/team/`).
Website hosted on Github Pages for free.

## Languages

The site is in Slovak (`/`) and English (`/en/`); the SK | EN switch is in the header.

- **Short UI texts** (menu, footer, buttons, headings, team bios) live in `src/i18n/ui.ts`. Add every new key to both `sk` and `en` – TypeScript reports a missing English key.
- **Shared pages** (home, events, projects list, team, contact, courses, podcasts) are written once in `src/views/` and used by both `src/pages/<page>.astro` and `src/pages/en/<page>.astro`.
- **Text-heavy pages** (about us, info, project pages) have a separate English copy in `src/pages/en/`. When you edit the Slovak page, update the English one too.
- **Event articles**: put the English translation next to the Slovak file as `<name>.en.md`, with the same `slug`. Without it, the event appears only on the Slovak site.
