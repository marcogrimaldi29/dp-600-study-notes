# Accessibility

I want everyone preparing for DP-600 to be able to read and get around these notes, including people who use a keyboard instead of a mouse, a screen reader, screen magnification, high zoom or any other assistive technology. This statement covers what the site does today, how it was last checked, where it still falls short, and how to tell me about a barrier.

> [!NOTE]
> **Target: [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/).** This is the goal that guides the work, not a claim of conformance. The site has been checked against it by me, as described under [Latest Check](#-latest-check), not audited by a third party.

---

## ✅ What's in Place

- **Keyboard:** every link and control works from the keyboard and shows a clear focus outline. A **Skip to main content** link comes first on every page, and a **Back to top** button closes every page. Wide tables, code blocks and diagrams that scroll sideways can take keyboard focus, so you can scroll them with the arrow keys, and a screen reader announces each one by name, such as "Diagram: Choose a Storage Mode". The button that copies a code block appears as soon as it takes focus.
- **Search:** results are ordinary links you can reach with **Tab**, and a screen reader announces how many results there are as you type.
- **Screen readers:** each page declares its language and uses landmarks for the header, navigation, search, main content and footer, and the previous and next page links at the bottom of each page are a labelled navigation region. Headings follow in order without skipping levels, and every table has header cells. Code blocks are read as code, without their line numbers, and the checkboxes in the review checklists of the cheatsheet and the DAX appendix are named after their item.
- **Images and diagrams:** the only image is the logo, and its link has a text name. Each diagram is named after its section, such as "Diagram: Choose a Storage Mode". If JavaScript is off, you see the diagram's text definition instead of an empty box.
- **Colour and contrast:** all text, including the buttons on the home page, code highlighting, search results and the labels inside diagrams, meets the WCAG AA contrast ratio of 4.5:1. Diagram lines and focus outlines reach at least 3:1. Links in running text are underlined in their own colour, so they never rely on colour alone.
- **Zoom and small screens:** the layout reflows down to 320 pixels wide (the equivalent of 400% zoom) without the page scrolling sideways. On narrow screens the navigation moves into a menu. Diagrams stop shrinking once their labels reach 12 pixels, and scroll inside their own box from there.
- **One theme:** the site has a single dark theme, so there's no setting to get wrong and no preference is stored in your browser.

## 🔍 Latest Check

**December 9, 2026.** This was a full check of the site, done in two passes.

I checked all 11 pages with [axe-core](https://github.com/dequelabs/axe-core) 4.14.1 against the WCAG 2.0, 2.1 and 2.2 Level A and AA rules and axe's best-practice rules, at desktop width (1,280 pixels) and at 320 pixels, loading each page fresh and waiting for all 26 diagrams to render. The site has a single dark theme, so there was only one to check. I also ran it with the navigation menu open, with search showing results and one selected with the arrow keys, and with the copy buttons focused. I measured the text that axe can't check on its own: text on the gradient button, every label and line in every diagram, every code highlighting colour, the search results and the search placeholder. By hand, I also checked the Tab order, that focus is always visible, that nothing hidden can take focus, reflow, headings, table markup and alt text.

The first pass found these WCAG failures:

- **Contrast (1.4.3):** the text on the **Start Studying** button, the footer credit line, code comments, the labels on diagram arrows, the centre of the mind map, the theme's link blue on the skip link, the sidebar credit and in search results, the parent-page line in search results, and the search placeholder (1.9 to 4.43:1, with the search parent-page line the lowest)
- **Use of colour (1.4.1):** links in running text stood out from it by colour alone (2.1:1 against the text around them), with a faint grey underline
- **Non-text contrast (1.4.11):** the branch lines in the mind map (1.1 to 1.9:1)
- **Focus visible (2.4.7, 1.4.11):** buttons such as **Start Studying** had no focus outline, only their usual faint shadow
- **Resize text (1.4.4):** diagrams shrank to fit the column, so their labels were as small as 5.3 pixels at desktop width and 2 pixels at 320 pixels
- **Reflow (1.4.10):** at 320 pixels, five pages scrolled sideways as a whole, because KQL and DAX code blocks, which have no syntax highlighting, grew to the width of their longest line
- **Keyboard (2.1.1):** tables and code blocks that scroll sideways couldn't take focus
- **Focus order (2.4.3):** on narrow screens, the theme credit in the sidebar was drawn at the bottom of the page but came fourth in the Tab order
- **Name, role and value (4.1.2):** the 35 checkboxes in the review checklists had no name
- **Non-text content (1.1.1):** the diagrams had no accessible name

Beyond WCAG, it also found a second footer landmark, two empty table header cells in the DAX appendix, the previous and next page links laid out as a table, table styling that makes some browsers drop table semantics, code line numbers read aloud before the code, and search results that weren't announced.

I fixed all of them, and checked the fixes by rebuilding all 11 pages in the browser with them applied, before publishing them. That second pass, with the same pages, widths and states, caught two problems the first fixes missed: the attributes in the two star schema diagrams are drawn smaller than other labels, so they still shrank below 12 pixels, and the new diagram colours made the labels on the pie chart's slices hard to read (1.9:1). With those fixed too, axe found no violations, best-practice rules included. Every measured text now reaches at least 4.5:1, diagram lines and focus outlines reach at least 3:1, no diagram label is smaller than 12 pixels, no page scrolls sideways at 320 pixels, and every box that scrolls sideways takes focus and has its own name.

Automated tools catch only part of what matters, so treat this as a self-assessment, not a guarantee.

## 💻 Supported Environments

The site is built for current versions of Microsoft Edge, Google Chrome, Mozilla Firefox and Apple Safari, on desktop and mobile. If something doesn't work with NVDA, JAWS, Narrator, VoiceOver, TalkBack or another assistive technology, treat it as a bug and report it.

## ⚠️ Known Limitations

- **Not yet tested by a screen-reader user.** The checks above are automated or done by keyboard. Nobody has yet worked through the notes with NVDA, JAWS or VoiceOver.
- **No automated check runs when the site is built,** so a later change could introduce a problem that stays until the next manual check.
- **Diagrams are drawn as images.** A screen reader announces each diagram by the name of its section, but it may not be able to follow the diagram box by box, and the diagrams have no separate text description.
- **The exam weights pie chart on the home page matches slices to its legend by colour.** The table under it gives the same weights as text.
- **Wide tables, code blocks and diagrams scroll sideways** rather than shrinking the text. At desktop width, 9 of the 26 diagrams do, and all but one do on narrow screens. You can scroll them with the keyboard, but it can still be awkward with a screen magnifier.
- **The arrow keys in search aren't announced.** They highlight a result on screen, but focus stays in the search box, so a screen reader doesn't read the highlighted result. Press **Tab** to move through the results as links instead.
- **The theme credit is hidden on narrow screens,** to keep the Tab order in step with the page. Just the Docs is still credited in the footer of every page.
- **English only.** The notes follow the English version of the exam and Microsoft's English documentation.

## 🐞 Reporting a Barrier

If something gets in your way, please [open an issue](https://github.com/marcogrimaldi29/dp-600-study-notes/issues/new?template=ISSUE_TEMPLATE.md) with the **🐞 Report a problem with the notes** template, mark it as a **Bug** (or a **Device issue** if it only happens on one device), and start the title with **"Accessibility:"**.

It helps to include:

- What you were trying to do, and what got in the way
- A link to the page or section
- Your device, operating system and browser
- Any assistive technology you use, with its version if you know it
- A screenshot or recording, only if you're comfortable sharing one

You never need to share anything about your own functional diversity, only what went wrong. If you can't use GitHub, send me a private message on [LinkedIn](https://www.linkedin.com/in/marco-grimaldi29/) instead, starting it with **"Accessibility: DP-600 Study Notes"**.

## 🔄 What Happens Next

Barriers that stop you reading or moving around the notes come first, ahead of other site bugs and content reports. I maintain the site on my own, so fixes are best effort, as the [contributing guide](https://github.com/marcogrimaldi29/dp-600-study-notes/blob/master/.github/CONTRIBUTING.md) explains. If a fix will take a while, I'll suggest a workaround on the issue where there is one.

---

*Last reviewed: December 9, 2026.*
