# AveFold profile card — implementation prompt

Build a responsive, single-page personal profile card for the AveFold assignment. Use plain HTML, CSS, and JavaScript so it opens locally without installing dependencies. Keep the page focused on one profile card rather than expanding it into a full portfolio.

## Personalization inputs

Replace these fields with the profile owner's answers before treating the page as final:

- **Name:** Manav Limbachiya
- **Professional role/headline:** AI / Generative AI Engineer (use as a professional profile headline; do not imply current employment if the owner is an intern)
- **Short introduction:** Builds practical AI systems using generative technologies.
- **Three technical skills:** Python & Machine Learning; Generative AI & Agentic AI; Full-Stack Development
- **Expertise:** LangChain, LangGraph, Advanced RAG, LLMs, FastAPI
- **Education:** B.Tech Computer Science and Engineering, PDEU
- **Location:** Gujarat, India
- **GitHub:** https://github.com/manavlimbachiya123456-star
- **Design direction:** [Preferred palette, style, and typography]
- **Additional functional feature:** [Choose one: expandable bio, copy email, résumé download, or another concrete interaction]
- **Feature-specific content:** [Bio text, email address, résumé file, or other required data]
- **Optional links:** [Only include links supplied by the owner]

Do not invent personal claims, contact details, experience, or links. Use clearly labeled editable placeholders for missing inputs.

## Required experience

1. Present the name as the primary heading and the professional role immediately below it. Display exactly three technical skills in a clearly labeled section.
2. Provide a working light/dark toggle. Both themes must have readable contrast, the control must show its current state to assistive technology, and the selected theme should persist across reloads when browser storage is available. Respect the device's preferred color scheme before the visitor makes a choice.
3. Use a clean, polished desktop layout and a mobile layout that works down to 320px width without horizontal scrolling. Keep tap targets comfortable and body copy at least 16px.
4. Implement one additional functional feature based on the owner's selection. It must perform a real action, have clear feedback or state, and work with keyboard as well as pointer input. The starter implementation uses an expandable “More about me” section.
5. Use semantic HTML, visible keyboard focus, appropriate button labels and ARIA state, reduced-motion support, and no unnecessary framework dependencies.

## Visual direction for the starter

Use a modern editorial card: generous whitespace, a bold name, a restrained blue accent, a geometric monogram panel, subtle borders and shadow, and compact skill rows. On narrow screens, stack the visual panel above the content. Adapt this direction to the owner's preferences once provided.

## Acceptance checks

- The page displays the owner's actual name, role, and three selected skills, or explicitly marked placeholders if details are unavailable.
- The theme toggle changes colors and its accessible label/state; a reload retains a manually chosen theme.
- The extra feature works, announces its state where appropriate, and can be activated with a keyboard.
- At desktop and mobile widths, text remains legible, card content is not clipped, and there is no horizontal overflow.
- HTML, CSS, and JavaScript have no editor diagnostics or JavaScript syntax errors.

## Project files

- `index.html`: semantic content and controls.
- `styles.css`: responsive styling and themes.
- `script.js`: theme persistence and additional interaction.
