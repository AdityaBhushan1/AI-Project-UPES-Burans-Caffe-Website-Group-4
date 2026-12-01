# Burans Cafe Website

## Team

| Name | Batch | SAP ID |
|---|---|---|
| Bhavya Mangal | B26 | 590035003 |
| Ujjawal Madaan | B25 | 590034110 |
| Aditya Bhushan | B26 | 590042215 |
| Gurusewak Sing | B25 | 590037263 |
| Anviti Tripathi | B26 | 590036807 |
| Riddhima Negi | B26 | 590032013 |

- **Team name:** Team Ai Legends
- **Subject:** AI Foundation and Ethical AI
- **Submitted to:** Bhavna Kaushik

A React website prototype for a café concept in Landour, Mussoorie. It presents the cafe's menu, preparation and sourcing stories, values, FAQs, and visit information. The project was created for the **AI Foundations and Ethical AI** assignment, which asks students to build a website prototype and critically review AI-generated work.

**Live site:** [Burans Cafe](https://ai-foundation-project.adityahomelab.xyz/)

> **Prototype notice:** The address, phone number, email, opening hours, prices, sourcing details, press quotes, and “since 1994” claim are sample content. Verify them with the cafe owner before publication. The six photographs in the scroll story load from Unsplash and should be replaced with owner-approved images for a real launch.

## Project brief

The assignment asks for a cafe website supporting a launch campaign, a written critique with at least five issues in AI-generated work, and a one-slide summary for the owner. This repository contains the website prototype, a critique, and a copy-ready owner summary.

The current implementation is a **single-page website**. Its links scroll between sections rather than opening separate pages.

## Website walkthrough

The page combines standard content sections with a scroll-controlled story sequence:

| Section | What it contains |
|---|---|
| **Home** | Cafe introduction, location and altitude details, layered mountain artwork, drifting petals and mist, and links to the menu and visit information. |
| **Ticker** | A moving strip of short cafe and ingredient details. |
| **The Burans experience** | Six full-screen story scenes on larger screens, with a progress indicator and links to the menu and visit sections. The scenes use external Unsplash photos. On small screens, the scenes appear as a vertical stack. |
| **Menu** | Five categories and 24 items with rupee prices. On fine-pointer devices, hovering or keyboard-focusing an item opens an illustrated detail tag. Touch devices and visitors who request reduced motion get a card-based menu instead. |
| **How the decoction happens** | Four preparation steps. Visitors can select a step with its buttons or dots; on larger screens, and when reduced motion is not requested, the section also follows page scrolling. |
| **The hills** | Five named ingredient locations. Selecting or focusing a location highlights its illustrated panel on larger screens. |
| **Our way** | Six principles describing the cafe's stated approach to buransh, chai, pahadi Maggi, pricing, parathas, and seasonal closure. |
| **The room** | A six-tile illustrated gallery about the cafe and its surroundings. |
| **Press strip** | A decorative scrolling strip of quotes. Treat the quotes and publication names as unverified sample content. |
| **Questions** | Six expandable FAQ entries covering buransh, directions, Wi-Fi, food, and visiting seasons. |
| **Visit** | Opening hours, address and contact links, a decorative map illustration, and a demo table-request form. |
| **Footer** | Cafe name, address, and a back-to-top link. |

The primary navigation links to the menu, preparation, ingredient locations, ethos, room, and visit sections. A visual scroll rail also marks the top and FAQ sections.

## Menu at a glance

The menu is maintained in src/data/menu.js and currently contains **24 items**:

| Category | Items | Examples |
|---|---:|---|
| Chai | 6 | Adrak Ilaichi Chai, Kahwa, Gud ki Chai |
| Buransh | 3 | Buransh Juice, Buransh Iced Tea, Buransh Soda |
| Coffee & Cocoa | 4 | Pahadi Coffee, Walnut Mocha, Hot Chocolate |
| Pahadi Plates | 6 | Aloo Paratha, Aloo ke Gutke, Pahadi Maggi |
| Bakery & Mithai | 5 | Walnut Brownie, Apple Crumble, Bal Mithai |

Each menu item includes a name, price, Devanagari name, ingredient note, taste description, and illustration slug. Prices and menu details are sample content, not a verified live menu.

## Design and interaction

- **Visual style:** A dark, warm palette with gold and buransh-red accents, layered typography, and Hindi/Devanagari lettering.
- **Motion:** The page includes a loading screen, animated hero artwork, a scroll-progress story, smooth scrolling, reveal transitions, and moving ticker strips. The regular loader runs for about 4.8 seconds, including its closing hold; it shortens when reduced motion is requested.
- **Responsive behavior:** Layouts adapt for mobile and tablet widths. The scroll story becomes a vertical sequence on small screens, and the menu has a card layout that does not rely on hover.
- **Reduced motion:** JavaScript checks the reduced-motion preference for several effects. CSS disables several decorative animations, and the menu switches to its static card layout.
- **Keyboard and assistive technology:** The page includes a skip-to-content link, visible focus styles, semantic navigation/main/footer regions, native expandable FAQ details, and labeled form fields. The map and quote ticker are hidden from assistive technology because they are decorative.
- **Typography and photos:** Google Fonts are loaded from Google Fonts, and story photos are loaded from Unsplash. Those assets need an internet connection; local fallback fonts are defined in the styles.

## Reservation form limitation

The form checks that a name is entered and that the phone number matches a basic pattern. It displays a message in the browser, but does **not** submit, save, or send a reservation. The selected date is not validated, and the form does not contact the cafe. Its confirmation is not a booking.

## Technology and scripts

- React 18 and React DOM
- Vite with the React plugin
- JavaScript ES modules and CSS
- Hand-authored SVG menu illustrations, written by scripts/make-images.mjs

Available package scripts:

| Command | Purpose |
|---|---|
| npm run dev | Start the Vite development server at http://localhost:5173 and open it in a browser. |
| npm run build | Create the production bundle in dist/. |
| npm run preview | Serve the production build locally. Run npm run build first. |
| npm run images | Recreate the menu illustrations and favicon from the SVG-generation script. |

> **Image script note:** npm run images deletes and recreates public/images/menu/ and overwrites public/images/favicon.svg. Back up custom assets in those locations before running it.

No test or lint scripts are defined in package.json.

## Run locally

Install Node.js and npm, then run these commands from the project root:

    npm install
    npm run dev

To create and review a production build:

    npm run build
    npm run preview

## Project structure

    .
    ├── index.html                   Page metadata, font links, and React mount point
    ├── package.json                 Dependencies and npm scripts
    ├── vite.config.js               Vite and React plugin configuration
    ├── scripts/
    │   └── make-images.mjs           Writes menu and favicon SVGs
    ├── public/
    │   └── images/
    │       ├── favicon.svg
    │       └── menu/                 SVG illustrations for menu items
    └── src/
        ├── App.jsx                   Page composition and scroll/reveal effects
        ├── main.jsx                  React entry point and stylesheet imports
        ├── components/               Hero, navigation, menu, story, and content sections
        ├── data/
        │   ├── menu.js               Menu categories and item content
        │   └── site.js               Cafe details, hours, preparation steps, sourcing, ticker, FAQ, and quote content
        ├── hooks/
        │   ├── useReveal.js          Scroll-triggered reveal and count-up helpers
        │   └── useSmoothScroll.js    Scroll behavior and section navigation
        ├── lib/
        │   └── utils.js              Shared motion, formatting, and animation helpers
        └── styles/                   Theme tokens, layout, animation, and section styles

## Critical review of the prototype

The prototype has a clear visual identity, but its content, branding, and interactions need human review before it could represent a real business. These issues are visible in the current code:

1. **The loader copy does not match the cafe story.** src/components/Loader.jsx cycles through “Packing the filter,” “Drawing decoction,” and “Pulling,” which suggest a different coffee-making style from the chai-focused page. It also reads SITE.tamil, but that property is not defined in src/data/site.js, so the line beneath the loader title is empty.
2. **The scroll-story photos are external and generic.** src/components/ScrollStory.jsx loads six Unsplash images. They require a network connection and may not show this cafe or its ingredients. Replace them with approved images and confirm usage rights before launch.
3. **The reservation message can be mistaken for a real booking.** src/components/Visit.jsx checks a name and phone pattern, then displays a local demo message. It does not send or store the request, and it does not validate the selected date. A real launch needs a connected booking workflow and clear confirmation behavior.
4. **Business details are unverified.** The address, phone, email, hours, prices, and “since 1994” claim appear in src/data/site.js, src/data/menu.js, or the page metadata. Confirm them with the owner before publication.
5. **The map is decorative.** The map in src/components/Visit.jsx is marked aria-hidden and has no directions link or map provider. Add verified directions and a text alternative before launch.
6. **Sourcing and press statements need evidence.** The named ingredient locations, supplier relationships, preparation claims, publication names, and quotes are presented as facts. Check and approve each claim; remove anything that cannot be substantiated.
7. **The FAQ includes legal and health-related assurances.** The hemp-seed chutney answer makes a legal claim and says it has “no other effect whatsoever.” Verify this wording with appropriate sources and avoid unsupported assurances.
8. **Accessibility needs hands-on review.** The prototype includes keyboard focus styles and some keyboard interactions, but the visual scroll rail is click-based rather than a standard navigation control. Test keyboard-only use, screen readers, contrast, zoom, and mobile layouts with assistive technology.
9. **The loader delays access to the page.** It runs for about 4.8 seconds for visitors who do not request reduced motion. Consider whether the animation should be shorter or skippable, and check performance on slower devices.
10. **Some promotional content is hidden from screen readers.** The quote marquee is marked aria-hidden. If verified reviews are important to the launch, include them in readable page content as well.

### Ethical AI review checklist

- Fact-check names, dates, locations, prices, business history, sourcing, and quotations.
- Ask the cafe owner to approve copy and confirm supplier or preparation claims.
- Do not imply that a reservation, message, or order has been received when the interface does not send it.
- Review legal, dietary, allergen, and health-related language; avoid unsupported assurances.
- Check that motion, external assets, and interaction patterns do not block access to essential information.
- Label the website as a student prototype until its details and services are verified and operational.

## Owner summary slide

**Burans Cafe — a digital first impression for Landour**

- **What it offers:** A story-led cafe website with a menu, preparation and sourcing stories, FAQs, location details, and a table-request interface.
- **What works:** A consistent visual direction, detailed menu presentation, section navigation, and interactive stories about ingredients and cafe values.
- **What needs owner input:** Confirm the cafe name and brand, address, contact information, opening hours, menu and prices, sourcing and preparation claims, and testimonials.
- **Before launch:** Align the loader copy with the cafe, replace external story photos with approved images, connect the reservation form to a real workflow, add verified directions, and test accessibility and mobile behavior.
- **Decision requested:** Approve the verified business information and decide how reservations or orders should reach the cafe.

