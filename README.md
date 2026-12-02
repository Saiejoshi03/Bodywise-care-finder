# Be Bodywise Care Finder

**Submission name:** Be Bodywise Care Finder  
**Concept:** A concern-led product discovery experience for the Be Bodywise catalogue.

## Problem

Be Bodywise offers products across hair, body, face, sun protection, health and winter care. It can take effort for a shopper to move from a personal concern to a relevant product. In the supplied 18-response survey, 10 respondents identified as Be Bodywise customers; 2 respondents named product recommendations as an improvement area, while pricing was the most common answer (6 responses).

## Proposed solution

The Care Finder asks a few optional questions and maps the selected concern to a relevant catalogue product. It also keeps the wider store easy to browse with category links, a filterable bestseller shelf and customer review excerpts. Product names, prices, ratings, images and testimonials are linked to the public Be Bodywise catalogue; the shopping links open the official site. The finder is a discovery aid, not a diagnosis.

## Run locally

Open `index.html`, or start a local server from this folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish through GitHub and Vercel

This is a static site: no framework, build step, environment variables or backend are required.

### 1. Push the project to GitHub

Create a **blank public repository** named `bodywise-care-finder` on GitHub. Leave the “Add a README” option unchecked. In Terminal, run these commands from this project folder (replace the GitHub username):

```sh
cd "/Applications/Saiee"
git init
git add index.html app.js styles.css README.md .gitignore
git commit -m "Create Be Bodywise Care Finder"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/bodywise-care-finder.git
git push -u origin main
```

The public project URL will be `https://github.com/YOUR-USERNAME/bodywise-care-finder`.

### 2. Deploy it on Vercel

1. Sign in to [Vercel](https://vercel.com/) with GitHub and choose **Add New → Project**.
2. Import `bodywise-care-finder`.
3. Use the project root (`.`); choose **Other** if a framework preset is requested.
4. Leave the build command and output directory blank, then choose **Deploy**. Vercel serves `index.html` directly.
5. Copy the resulting `https://bodywise-care-finder.vercel.app` link (the exact project subdomain may vary) into the assignment submission.

Later changes can be pushed with `git add`, `git commit`, and `git push`; Vercel will redeploy from the connected GitHub repository.

## Mosaic submission form

- **Part 1 (required):** Upload the customer research document. The form asks for at least five customers of the same brand, including each person's actual name and phone number, products used and key insights, plus the problem explored, alternatives considered, and the chosen problem with rationale. The supplied survey can inform the research, but it does not include phone numbers or all the requested conversation details; do not fill gaps with invented information. Get each participant's consent before including their name and phone number.
- **Part 2 app name:** `Be Bodywise Care Finder`
- **Part 2 web app link (required):** Paste the live Vercel deployment URL after it is deployed, not the localhost preview.
- **Brief description (optional, within 500 characters):**

  > A concern-led product discovery prototype for Be Bodywise. Visitors select a care concern and a few preferences; the finder maps their choices to a relevant catalogue product. Category browsing, bestsellers and customer reviews make the wider range easier to explore. The concept responds to survey feedback, including requests for better product recommendations. It is not a diagnosis.

- **Demo video:** Optional; no YouTube video is needed.
- **GitHub repository:** Optional field, but include the repository link if you publish the code there.
- **Other form requirements:** The form also requests your personal and college details, a CV upload (PDF, DOC or DOCX, maximum 5 MB), and an originality confirmation. Complete confirmations only when accurate.

## Files

- `index.html` — page sections, product categories, review excerpts and page metadata.
- `styles.css` — responsive layout and visual styling.
- `app.js` — rotating product creative, concern questions and product matching, and bestseller filters.
- `Customer Feedback Survey- Mosaic.csv` and the two assignment PDFs — supplied research/brief files; excluded from the deploy commands above.

## Notes

This is a student concept, not an official Be Bodywise service. The page loads the official brand mark, product imagery and Google Fonts from external servers, so those assets require internet access. Prices and product availability can change; confirm them on the official store before presenting.
