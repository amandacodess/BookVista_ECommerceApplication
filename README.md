# BookVista — Frontend

A maintainable, production-style refactor of the BookVista bookstore. **Pure
HTML, CSS and JavaScript — no backend, no build step.** Book data lives in JSON
and is rendered dynamically in the browser.

## Running it

Because the pages load JSON and HTML partials with `fetch()`, open the site
through a local web server (not `file://`):

```bash
# from the project root
npx http-server frontend -p 4173 -c-1
# then open http://localhost:4173/
```

Any static server works (`python -m http.server`, VS Code Live Server, etc.).

## Structure

```
frontend/
├── index.html              # Home page
├── assets/
│   ├── css/
│   │   ├── base.css         # reset, design tokens (colours/fonts), utilities
│   │   ├── layout.css       # header, footer, hero, content bands, testimonials
│   │   ├── components.css   # buttons, book/category cards, search, cart, forms, modal
│   │   ├── books.css        # category pages, product detail, banners
│   │   ├── chatbot.css      # assistant interface
│   │   └── responsive.css   # desktop → mobile breakpoints (load last)
│   ├── js/
│   │   ├── utils.js         # BV namespace: paths, price, storage, toast, event bus
│   │   ├── data.js          # loads & caches the JSON catalogue + lookups
│   │   ├── components.js     # injects navbar/footer partials into [data-include]
│   │   ├── navbar.js         # mobile menu + search panel toggles
│   │   ├── search.js         # live catalogue search
│   │   ├── wishlist.js       # heart favourites (localStorage) + wishlist page
│   │   ├── book-card.js      # reusable card/category markup
│   │   ├── cart.js           # cart sidebar + add-to-cart (localStorage)
│   │   ├── carousel.js       # hover-to-play video testimonials
│   │   ├── home.js           # renders home + products grids
│   │   ├── category.js       # renders a category from ?cat=
│   │   ├── book.js           # renders a book from ?id= + recommendations
│   │   ├── chatbot-ui.js     # assistant UI (rule-based; Mistral-ready)
│   │   ├── auth.js           # login/register (localStorage demo)
│   │   ├── checkout.js       # cart review + order placement (localStorage)
│   │   └── main.js           # per-page bootstrap
│   ├── images/  videos/  icons/  fonts/
├── components/              # reusable HTML partials (navbar, footer, …)
├── pages/                   # category, book, products, chatbot, wishlist,
│                            #   checkout, login, register, about
└── data/                    # books.json, categories.json, authors.json
```

## How it fits together

- **One template per concept.** The ~48 per-book HTML files and 4 per-category
  files were replaced by two dynamic templates: `pages/book.html?id=<slug>` and
  `pages/category.html?cat=<id>`. All book content lives in `data/books.json`.
- **Reusable components.** The navbar and footer are single partials in
  `components/`, injected into every page via `data-include`. Book, category and
  recommendation cards share one renderer (`book-card.js`).
- **Shared behaviour** (search, wishlist hearts, cart, mobile nav) is wired once
  in `main.js` and works on every page.
- **State is client-side only** — cart, wishlist and accounts use `localStorage`.

## Chatbot

`pages/chatbot.html` is a complete assistant **interface** (conversation area,
typing animation, suggestion chips, recommended-books panel, input, send button,
loading state). It uses a local rule-based reply generator — **no AI yet**. To
connect a Mistral backend later, replace the body of `getBotResponse()` in
`assets/js/chatbot-ui.js`; the rest of the UI already handles async replies.

## Data

`data/books.json` holds every book (`id`, `title`, `author`, `price`,
`category`, `image`, `description`, `legacyUrl`). `categories.json` and
`authors.json` are derived from it. Update the JSON to change the catalogue —
no HTML edits required.

> This `frontend/` folder is the canonical app. The original flat HTML/CSS/JS
> storefront files were removed once fully superseded by this refactor.
>
> `frontend/admin/` holds an admin dashboard whose pages expect a separate
> backend API; it is not part of the static storefront and won't be fully
> functional when served as plain files.
