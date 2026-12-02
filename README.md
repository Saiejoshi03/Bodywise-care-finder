# Be Bodywise Care Finder

**A student-built product discovery prototype for Be Bodywise.** The experience helps shoppers move from a care concern to a relevant catalogue product, then browse the wider range.

> Independent concept project. This is not an official Be Bodywise product or service.

**Live web app:** Pending Vercel deployment  
**Source repository:** `bodywise-care-finder`

## The problem

Be Bodywise has products across hair, body, face, sun protection, health and winter care. Finding an appropriate place to start can be difficult when someone arrives with a specific concern but sees a broad catalogue.

The supplied survey received 18 responses; 10 respondents identified as Be Bodywise customers. Product recommendations were named as an improvement area by 2 respondents, while pricing was selected by 6. These are early directional signals from a small survey, not representative market research.

## The solution

The Care Finder asks a few optional questions and maps the selected concern and preferences to a relevant product in the public catalogue. The same page also provides category browsing, a filterable bestseller section and customer review excerpts, so shoppers can continue exploring the wider range.

## What’s included

- Rotating product creative featuring official Be Bodywise product imagery.
- Three-step concern finder with a product match and an explanation of why it was suggested.
- Category links for Hair, Body Care, Face, Sun Protection, Health & Fitness, and Winter Care.
- Filterable product cards showing catalogue names, current listed prices and ratings.
- Short review excerpts attributed to the public Be Bodywise site.
- Responsive layout for desktop and mobile screens.

## Run locally

No package installation or build step is needed. Open `index.html` directly, or run a local server from the project folder:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy on Vercel

This is a static HTML, CSS and JavaScript project. Import the GitHub repository into Vercel, select **Other** as the framework preset, use the repository root, and leave the build command blank. Deploy the static files directly. See [Vercel’s static site build guidance](https://vercel.com/docs/builds) and [Git repository deployment guide](https://vercel.com/docs/git).

After deployment, replace **“Pending Vercel deployment”** above with the live `.vercel.app` URL so reviewers can open it from the repository page.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, product categories and review content |
| `styles.css` | Responsive styling and layout |
| `app.js` | Carousel, concern questions, recommendation rules, and bestseller filters |
| `.gitignore` | Excludes local/system files, Vercel output, and supplied research/assignment documents |

## Research, catalogue and attribution

The product names, listed prices, ratings, product images, categories and review excerpts are sourced from the public [Be Bodywise homepage](https://bebodywise.com/), [Shop All catalogue](https://bebodywise.com/shop/all), and category pages for [Hair](https://bebodywise.com/shop/hair), [Body Care](https://bebodywise.com/shop/body-care), [Face](https://bebodywise.com/shop/skin), [Sun Protection](https://bebodywise.com/shop/sun-protection), [Health & Fitness](https://bebodywise.com/shop/nutrition) and [Winter Care](https://bebodywise.com/shop/winter-care). Links in the app send shoppers to the official store.

The supplied customer survey is used only for aggregate observations in this README and on the page. The survey CSV and assignment PDFs are intentionally excluded from GitHub: the CSV contains respondent information and the PDFs are submission materials, not app assets. The `.gitignore` lists those files explicitly.

## Limitations

- This is a front-end prototype. It has no backend, account system, cart integration, live product feed or data collection.
- Product information and recommendation rules are maintained in `app.js`; prices, ratings, availability and product pages can change on the official store.
- The finder matches catalogue wording to a visitor’s selections. It is not a medical assessment or diagnosis.
- The brand mark, product photographs and Google Fonts load from external servers, so they require internet access. Their use here is for this student prototype.
- Customer review excerpts are testimonials from the official brand site; they are not results from the supplied survey or independent product claims.

## GitHub repository setup

For a clean, reviewable repository, commit the app source and project documentation:

```text
index.html
styles.css
app.js
README.md
.gitignore
```

Keep the supplied customer CSV, assignment PDFs, personal information, credentials and local deployment settings out of the repository. The current `.gitignore` excludes the provided research and assignment files. Avoid adding fabricated badges, tests, analytics or claims of official brand affiliation.

This working copy already has a local `main` branch and an `origin` remote. Before pushing, create the GitHub repository and replace the placeholder remote with its real URL:

```sh
git remote set-url origin https://github.com/YOUR-USERNAME/bodywise-care-finder.git
git add README.md .gitignore
git commit -m "Polish GitHub project documentation"
git push -u origin main
```

The completed customer research document is stored separately under `Sub/` and is ignored by Git. Upload it to the Mosaic submission form as requested; do not add it to this public code repository.

For the GitHub repository **About** panel, use:

- **Description:** `Student-built concern-led product discovery prototype for Be Bodywise.`
- **Topics:** `product-discovery`, `vanilla-javascript`, `customer-research`, `static-site`, `student-project`
- Add the public Vercel URL under **Website** after deployment.

## Mosaic submission

- **App name:** Be Bodywise Care Finder
- **Web app link:** Required; paste the live Vercel URL after deployment. A localhost link is not shareable.
- **Demo video:** Optional; no YouTube video is required.
- **GitHub repository link:** Optional in the form; include it if the repository is published.
- **Part 1 customer research document:** Required separately. The form requests details for at least five same-brand customers, including actual names, phone numbers, products used, key insights, the problem explored, alternatives considered, and the problem chosen with rationale. The supplied survey does not include all of these conversation details. Do not invent missing information, and obtain participants’ consent before including their names and phone numbers.
- The form also requests personal and college details, a CV upload (PDF, DOC or DOCX, up to 5 MB), and an originality confirmation.
