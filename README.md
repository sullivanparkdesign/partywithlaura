# pARTy With Laura website

The redesigned website for pARTy With Laura (partywithlaura.com), built by Sullivan Park Design.

Plain HTML, CSS and a little JavaScript. No build step: every page is a file in this folder.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| About | `about.html` |
| What We Offer | `what-we-offer.html` |
| Weekly Classes | `weekly-classes.html` |
| Paint Parties | `paint-parties.html` |
| Summer Camps | `summer-camps.html` |
| Gallery | `gallery.html` |
| Booking | `booking.html` |
| Gift Cards | `gift-certificates.html` |
| Contact | `contact.html` |

File names match the current Squarespace page addresses, so links and search results keep working after launch.

Shared styles and scripts are in `assets/`, fonts (Gaegu and Source Sans 3) in `fonts/`, pictures in `images/`.

## Preview mode: change before launch

- Every page has `<meta name="robots" content="noindex, nofollow">` so the preview stays out of Google. Remove it from all pages at launch.
- The Booking, Gift Cards and Contact forms are not connected yet. On the preview they show a note asking people to email instead (see `assets/site.js`). Connect them to a form service before launch, and add that service's spam protection (honeypot or similar).
- Booking form field names sent with each enquiry: `name`, `phone`, `email`, `event_type`, `location`, `date`, `participants`, `message`. A link such as `booking.html?type=workshop` picks the type of event (also `birthday`, `adult`, `private`, `group`, `camp`, `corporate`).
- Class schedules, the summer camp schedule, party flyers and the class policies still link to files on the current Squarespace site (`partywithlaura.com/s/...`). Copy those files into `images/` before Squarespace hosting is cancelled.
- The link preview picture address (`og:image`) and page addresses (`og:url`) point at the GitHub Pages preview address. Change them to `https://partywithlaura.com/` at launch.
