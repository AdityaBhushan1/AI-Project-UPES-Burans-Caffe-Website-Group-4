# Burans Cafe Website

## Team

| Name | Batch | SAP ID |
|---|---|---|
| Bhavya Mangal | B26 | 590035003 |
| Ujjawal Madaan | B26 | 590034110 |
| Aditya Bhushan | B26 | 590042215 |
| Gurusewak Sing | B25 | 590037263 |
| Anviti Tripathi | B26 | 590036807 |
| Riddhima Negi | B26 | 590032013 |

- **Team Name:** Team Ai Legends
- **Subject:** AI Foundation And Ethical AI
- **Submitted To:** Bhavna Kaushik

A React prototype for a café concept in Landour, Mussoorie. The site presents a café home page, menu, story and sourcing sections, FAQ, and visit/reservation section. It was created for the **AI Foundations and Ethical AI** project, where students build a website prototype and critically evaluate AI-generated work.

> **Prototype notice:** Café details such as the address, phone number, opening hours, prices, sourcing claims, press quotes, and founding date are sample content in this prototype. Verify them with the café owner before publishing or relying on them.

## Project brief

The assignment asks for a café website supporting a launch campaign, a written critique identifying at least five issues with AI output, and a one-slide summary for the owner. This project provides the website prototype and includes a critique and copy-ready owner summary below.

The current implementation is a **single-page website** with navigation between sections, rather than a multi-page site. If separate pages are a strict course requirement, the prototype will need to be adapted.

## Website walkthrough

The site is built as one long, navigable page. The navigation and right-side scroll rail take visitors between these sections:

| Section | What it contains |
|---|---|
| **Home** | Brand introduction, location and altitude details, animated mountain ridges, drifting petals and mist, and buttons to jump to the menu or visit details. |
| **Menu** | Five categories and 24 listed items with prices in rupees. Desktop users can hover or focus an item for its illustration and description; touch users get a card-based menu. |
| **How it is made** | Four interactive steps covering buransh harvesting and infusion, chai preparation, and the griddle. Step buttons and dots select a step. |
| **Where ingredients come from** | Five named locations with ingredient and altitude descriptions. Selecting a location highlights its illustrated panel on larger screens. |
| **Our ethos** | Six principles describing what the café says it does differently, including seasonal buransh, freshly rolled parathas, and equal pricing for tables. |
| **The room** | A six-tile illustrated gallery describing the café atmosphere and valley views. |
| **Questions** | Six expandable FAQ entries about buransh, directions, Wi-Fi, food, and visiting seasons. |
| **Visit** | Opening-hours table, address and contact links, decorative map graphic, and the demo table-request form. |
| **Footer** | Café name, address, and a back-to-top control. |

The moving ticker and press-quote strip are decorative visual elements. Their content, like the rest of the café story, must be verified before a real launch.

## Menu at a glance

The menu is maintained in `src/data/menu.js` and currently has **24 items**:

| Category | Number of items | Examples |
|---|---:|---|
| Chai | 6 | Adrak Ilaichi Chai, Kahwa, Gud ki Chai |
| Buransh | 3 | Buransh Juice, Buransh Iced Tea, Buransh Soda |
| Coffee & Cocoa | 4 | Pahadi Coffee, Walnut Mocha, Hot Chocolate |
| Pahadi Plates | 6 | Aloo Paratha, Aloo ke Gutke, Pahadi Maggi |
| Bakery & Mithai | 5 | Walnut Brownie, Apple Crumble, Bal Mithai |

Each item has a name, price, Devanagari name, short ingredient note, taste description, and image slug. The menu and prices are sample content, not a verified live menu.

## Design and interaction

- **Visual direction:** A dark, warm palette with gold and buransh-red accents, layered typography, and Hindi/Devanagari lettering.
- **Motion:** The page uses a loading screen, animated hero art, smooth scrolling for fine-pointer devices, reveal transitions, a section-transition curtain, and a moving scroll indicator.
- **Responsive behavior:** Layouts adapt at mobile and tablet breakpoints. The menu has a non-hover card presentation for touch or reduced-motion users.
- **Reduced motion:** JavaScript checks the reduced-motion preference for several animations and interactions; CSS also reduces transition and animation durations and changes some animated sections to static content.
- **Keyboard and assistive technology:** The page includes a skip-to-content link, visible focus styles, semantic navigation/main/footer regions, native expandable FAQ details, and labels for form fields. Some visual-only elements, such as the map and quote ticker, are intentionally hidden from assistive technology.
- **Typography:** Google Fonts are requested by `index.html`; an internet connection is needed to load those fonts. Local fallback fonts are defined in the styles.

## Reservation form limitation

The form checks that a name is entered and that the phone number matches a basic pattern. It then displays a message in the browser. It does **not** submit, save, or send a reservation, and it does not validate the selected date or contact the café. Do not treat its confirmation as a real booking.

## Technology and scripts

- React 18 and React DOM
- Vite with the React plugin
- JavaScript (ES modules) and CSS
- Hand-authored SVG menu illustrations, generated by `scripts/make-images.mjs`

Available package scripts:

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server at `http://localhost:5173` and open it in a browser. |
| `npm run build` | Create the production bundle in `dist/`. |
| `npm run preview` | Serve the production build locally for review. Run `npm run build` first. |
| `npm run images` | Regenerate the menu SVG illustrations and favicon from the image-generation script. |

> **Image-generation note:** `npm run images` recreates `public/images/menu/` and writes the favicon. Back up any custom assets in those locations before running it.

There are no test or lint scripts defined in `package.json`. The production build is the available project-level validation command.

## Run locally

You need Node.js and npm installed. From the project root:

```bash
npm install
npm run dev
```

To check a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
.
├── index.html                 Page metadata, font links, and React mount point
├── package.json               Dependencies and npm scripts
├── vite.config.js              Vite and React plugin configuration
├── scripts/
│   └── make-images.mjs         Generates menu illustrations and favicon SVGs
├── public/
│   └── images/
│       ├── favicon.svg
│       └── menu/               SVG illustrations for menu items
└── src/
    ├── App.jsx                 Page composition and global scroll/reveal effects
    ├── main.jsx                React entry point and stylesheet imports
    ├── components/             Hero, navigation, menu, content sections, and footer
    ├── data/
    │   ├── menu.js             Menu categories and item content
    │   └── site.js             Café details, hours, steps, FAQ, and story content
    ├── hooks/
    │   ├── useReveal.js        Scroll-triggered reveal and count-up helpers
    │   └── useSmoothScroll.js  Scroll behavior and section navigation
    ├── lib/
    │   └── utils.js            Shared motion, formatting, and animation helpers
    └── styles/                  Theme tokens, layout, animation, and section styles
```

## Critical review of the AI-generated prototype

The prototype has a clear visual identity, but its content, branding, and interactions need human review before it could represent a real business. These are concrete issues visible in the current code:

1. **Branding is inconsistent.** `package.json` names the project “kaapi-kadai” and describes a filter-coffee house in Chennai; `src/components/Loader.jsx` also displays “KAAPI KADAI”. The rest of the page identifies Burans Cafe in Mussoorie. The loader also reads `SITE.tamil`, which is not defined in `src/data/site.js`, so that line has no configured value.
2. **The reservation confirmation is only a local demo message.** `src/components/Visit.jsx` checks a name and phone pattern, then displays a success-style message without transmitting or storing the request. The date field is not validated. A real launch needs a working booking workflow or an unmistakable demo notice.
3. **Online ordering is not implemented.** The page has a table-request form, but no contact-submission flow, order cart, payment, or food-order submission. The assignment's contact-or-ordering requirement should be checked against the instructor's expectations.
4. **Business details are unverified.** The precise address, phone, email, opening hours, prices, and “since 1994” claim appear in `src/data/site.js` or `src/data/menu.js` and need owner confirmation. Incorrect information could misdirect customers or create false expectations.
5. **The map is an illustration, not a location service.** The map in `src/components/Visit.jsx` is marked `aria-hidden` and has no directions link or map provider. Add verified directions and a text alternative before launch.
6. **Testimonials and sourcing statements need evidence.** The press names and quotes, named ingredient sources, supplier relationships, and preparation details are presented as facts. They should be checked and approved; remove claims that cannot be substantiated.
7. **Some statements need qualified review.** The FAQ makes a legal and health-related claim about hemp-seed chutney. Verify such statements with appropriate sources and avoid unsupported legal or health assurances.
8. **Accessibility needs hands-on testing.** The site has useful keyboard and reduced-motion features, but some interactions are hover-driven and the custom scroll rail is visual/click-based rather than a standard navigation control. Test keyboard-only use, screen readers, contrast, zoom, and mobile layouts with real assistive technology.
9. **The page's motion and loading delay may hinder visitors.** The loader runs for about 4.2 seconds, followed by a short hold before the page appears; several scroll and decorative animation effects also run throughout the page. Consider offering a faster path to content and testing performance on slower devices.
10. **Some displayed review content is inaccessible by design.** The press-quote marquee is marked `aria-hidden`; provide the underlying verified reviews in readable page content if they are important to the café or launch campaign.

### Ethical AI review checklist

- Fact-check names, dates, locations, prices, business history, sourcing, and quotations before publication.
- Ask the café owner to approve the language and confirm any claims about suppliers or preparation.
- Do not imply that a reservation, message, or order has been received when the interface does not send it.
- Review legal, dietary, allergen, and health-related language carefully; provide clear, accurate information without unsupported assurances.
- Check that decorative motion, fonts, and interaction patterns do not prevent people from accessing essential information.
- Label the site as a student prototype until its details and services are verified and operational.

## Owner summary slide

**Burans Cafe — a digital first impression for Landour**

- **What it offers:** A warm, story-led café website with a menu, preparation and sourcing stories, FAQs, location details, and a table-request interface.
- **What works:** Strong visual identity, a detailed menu presentation, clear section navigation, and interactive storytelling about ingredients and café values.
- **What needs owner input:** Confirm the café name and brand, address, contact information, opening hours, menu and prices, sourcing and preparation claims, and testimonials.
- **Before launch:** Fix the inconsistent loading-screen brand, connect the reservation form to a real workflow, add verified directions, test accessibility and mobile behavior, and remove or substantiate unverified claims.
- **Decision requested:** Approve the verified business information and decide how reservations or orders should reach the café.
