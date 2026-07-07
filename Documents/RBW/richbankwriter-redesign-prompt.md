# Prompt: Modernize richbankwriter.com

Use this prompt with an AI website builder / coding assistant (e.g. Claude Code) to rebuild richbankwriter.com as a modern, full-screen, fully responsive website.

---

## PROMPT TO USE

You are rebuilding the author website **richbankwriter.com** for Richard D. Bank, attorney and author of a Holocaust Trilogy and several books on Judaism. The current site is an outdated, image-heavy, non-responsive site built with a legacy drag-and-drop tool. Recreate it as a **modern, full-screen, fully responsive** website (mobile-first, works perfectly on phone/tablet/desktop) while preserving the existing brand identity, color scheme, copy, and book content.

### 1. Tech & Layout Requirements
- Modern HTML5/CSS3 (or React if a component-based build is preferred), semantic markup, no inline legacy table layouts.
- Full-bleed, full-screen hero section; fluid responsive grid throughout (CSS Grid/Flexbox).
- Sticky/transparent-on-scroll navigation bar that collapses into a mobile hamburger menu.
- Smooth scroll for in-page anchor links (e.g. Holocaust Trilogy section).
- Lazy-load images; optimize for fast load (compress book cover art, use `srcset`).
- Accessible: proper alt text on every image, sufficient color contrast, keyboard-navigable nav.
- SEO: carry over meta description/keywords from the original site (see below).

### 2. Color Palette (estimated — verify/replace with exact hex if needed)
The original site uses a literary, somber-but-warm palette appropriate to Holocaust memoir and Jewish heritage themes. Use as a starting point and adjust to match your screenshots/brand guide:

| Role | Color | Hex (estimated) |
|---|---|---|
| Primary background | Deep navy / charcoal | `#1B2430` |
| Secondary background | Warm parchment / cream | `#F5EFE3` |
| Accent (CTAs, links, dividers) | Antique gold | `#C9A24B` |
| Text on dark | Off-white | `#F4F1EA` |
| Text on light | Charcoal | `#23262B` |
| Muted / supporting text | Warm gray | `#7C7568` |

> ⚠️ These hex values are a best-effort estimate based on the site's visible design language — the original site's stylesheet wasn't programmatically accessible to extract literal values. If you have brand-exact colors (from a style guide or a color picker on the live site), substitute them here.

### 3. Global Navigation
HOME · BOOKS (dropdown: Newly Released, Holocaust Trilogy Series, Books about Judaism, Other Books) · ABOUT · SERVICES (dropdown: Writing Coach, Speaking/Reading Engagements) · CONTACT

### 4. Page-by-Page Content & Sections

#### A. Home / Hero
- Full-screen hero with author photo (`{{image: author-portrait}}`) and headline introducing Richard D. Bank as author of ten books.
- Bio teaser pulled from "A Message from Richard" copy (use as intro paragraph, with a "Read More" expansion or link to About):
  > For almost all my years inhabiting this planet, I have been writing... [full text below in About]
- Featured/Newly Released callout: **The Ship to America** — large hero card with cover (`{{image: cover-the-ship-to-america}}`) and CTA button linking to its book page.
- Secondary featured callout: **The Bus Ride** — card with cover (`{{image: cover-the-bus-ride}}`) and CTA.
- Pull-quote band (rotating or static), e.g.:
  > "Being a writer would mean so many things... being a thinker and even a philosopher, exploring and loving—a quiet calm person who was open to life." — Charles Reich
  > "Unless you write yourself, you can't know how wonderful it is..." — Anne Frank
- Footer: copyright, contact link, social if applicable.

#### B. Books Overview / Landing
A clean grid linking to each book cluster below. Use card components: cover image, title, one-line hook, "Learn More" button.

#### C. Holocaust Trilogy Series (dedicated section/page)
Intro line: *"I Am Terezin, Feig, and The Tree of Sorrow comprise Richard's Holocaust Trilogy."*
Give **each book its own full section** (image left/text right, alternating), each with: cover image, synopsis, a pull-quote review, and purchase links (Amazon / Barnes & Noble / Target where applicable).

1. **I Am Terezin** — `{{image: cover-i-am-terezin}}`
   - Review quote: "Richard Bank has given Theresienstadt a voice, complete with a personality, a moral rudder and a self-deprecation that is endearing... a remarkable, readable and informative work." — Nathan Katz, Ph.D., Distinguished Professor Emeritus, former Director of Jewish Studies, Florida International University
   - Buy: Amazon
2. **Feig** — `{{image: cover-feig}}`
   - Premise: Philadelphia attorney David Gold has never done a daring thing in his life — until he meets Jacob Feig, an Auschwitz survivor accused of murder.
   - Review quote: "In the end, Feig is really David Gold's book... his insistence that they share their hardest, deepest secrets leads to a deeper connection to the world." — Simone Zelitch, author of "Louisa," Community College of Philadelphia
   - Buy: Amazon
3. **The Tree of Sorrow** — `{{image: cover-tree-of-sorrow}}`
   - Note: completes the Holocaust Trilogy; explores growing up in the shadow of Holocaust survivors.
   - Review quote: "Filled with rich detail, narrative and dialogue... fully immerses the reader into an unforgettable journey toward love, loss and transcendence." — Ayesha F. Hamid, author of "The Borderland Between Worlds"
   - Buy: Amazon · Target · Barnes & Noble

#### D. Newly Released — The Ship to America (own dedicated page/section)
- Full hero treatment, cover `{{image: cover-the-ship-to-america}}`, synopsis, purchase links, "Newly Released" badge.

#### E. The Bus Ride (own dedicated page/section)
- Cover `{{image: cover-the-bus-ride}}`, synopsis, purchase links. Note relationship: follows the Holocaust Trilogy thematically (preceded by The Tree of Sorrow).

#### F. Books About Judaism — **single clustered page**
Build this as **one page containing all four Judaism titles together** (not split into separate book pages), each as its own card/module within the page, consistent visual treatment:

1. **The Everything Judaism Book** — `{{image: cover-everything-judaism-book}}`
   - "A complete primer to the Jewish Faith — From Abraham to Zionism, all you need to understand the key events, people and places."
2. **101 Things Everyone Should Know About Judaism** — `{{image: cover-101-things-judaism}}`
   - "What's the difference between Reform and Orthodox Judaism? What does it mean to keep kosher? And what are mitzvot? Compact and comprehensive... from the significance of the Torah and Talmud, to the importance of holidays and the meaning of religious objects and symbols."
   - Buy: Amazon · Simon & Schuster · Christian Book · Google Play
3. **The Everything Jewish History & Heritage Book** — `{{image: cover-jewish-history-heritage}}`
4. **Why Be Jewish? A Guide to Discovering and Maintaining Jewish Traditions and Values** — `{{image: cover-why-be-jewish}}`

Add a short intro paragraph at the top of this page: *"Richard D. Bank presents four books about Judaism."*

#### G. Other Books (own page/section)
Grid of remaining titles (e.g. *The Everything Guide to Writing Nonfiction* and any additional nonfiction/writing titles), each with cover `{{image: cover-other-book-N}}`, short description, and purchase links.

#### H. About
Full bio copy:
> Richard D. Bank received his BA from Temple University and his Juris Doctor from University of Pennsylvania Law School. He is the author of ten books. Most recently he published The Bus Ride, preceded by The Tree of Sorrow, which along with I Am Terezin and Feig, comprise his Holocaust Trilogy. Richard has published more than one hundred articles, short stories, essays, poetry, Op-Eds, and book reviews for publications including The Philadelphia Inquirer, Moment Magazine, Midstream, Philadelphia Jewish Exponent, Northeast Corridor, Writer's Digest, Voices International, Rathalla Review, and Philadelphia Forum.

Plus the longer personal essay from the homepage ("For almost all my years inhabiting this planet...") and the "Are you a writer?" reflection — combine into a warm, readable long-form About page with author portrait `{{image: author-portrait}}`.

#### I. Services
- **Writing Coach** — dedicated section describing his coaching services for writers (expand from the original "Writing Coach" page content).
- **Speaking / Reading Engagements** — copy:
  > Over the years, I have spoken to all sorts of groups, both large and small, to talk about my books and the subjects they involve. Sometimes I include a reading from my work but without exception, I always have a conversation with those in attendance. Audiences have ranged from Rotary clubs to religious institutions, senior citizen centers to high school classes, political and charitable organizations to book clubs. Whatever the venue, both the audience and I have always benefited from and enjoyed the experience.

#### J. Contact
Modern contact form (name, email, message) + direct contact info if available. Add availability note for booking speaking engagements or writing coach inquiries.

### 5. Image Reference Placeholders
Replace each `{{image: name}}` token with your actual image file. Suggested mapping based on the original site's assets:

| Placeholder | Original purpose |
|---|---|
| `{{image: author-portrait}}` | Richard D. Bank author photo |
| `{{image: cover-i-am-terezin}}` | I Am Terezin book cover |
| `{{image: cover-feig}}` | Feig book cover |
| `{{image: cover-tree-of-sorrow}}` | The Tree of Sorrow book cover |
| `{{image: cover-the-bus-ride}}` | The Bus Ride book cover |
| `{{image: cover-the-ship-to-america}}` | The Ship to America book cover |
| `{{image: cover-everything-judaism-book}}` | The Everything Judaism Book cover |
| `{{image: cover-101-things-judaism}}` | 101 Things Everyone Should Know About Judaism cover |
| `{{image: cover-jewish-history-heritage}}` | The Everything Jewish History & Heritage Book cover |
| `{{image: cover-why-be-jewish}}` | Why Be Jewish? cover |
| `{{image: cover-other-book-N}}` | Additional nonfiction/writing titles |
| `{{image: holocaust-trilogy-banner}}` | Decorative banner image for trilogy section |

### 6. Meta / SEO (carry over from original)
- **Title:** Richard D. Bank, Author of a Holocaust Trilogy
- **Description:** Richard D. Bank introduces The Tree of Sorrow, the final book in his Holocaust Trilogy. Richard also features a Judaism Series of four books.
- **Keywords:** Richard D. Bank, The Tree of Sorrow, Feig, I Am Terezin, The Bus Ride, The Ship to America, The Everything Judaism Book, 101 Things Everyone Should Know About Judaism, The Everything Jewish History and Heritage Book, Why Be Jewish

### 7. Footer
©[current year] richbankwriter.com — include nav links again, social icons if applicable, and a short closing line.

---

**Deliverable:** Production-ready, responsive site (or component set) implementing all sections above with the color palette, image placeholders, and book content as specified.
