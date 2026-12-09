# LOMA RECORDS — Interactive Landing Page

An original concept website using the **exact photographs, vinyl artwork, Loma logo, and two motion videos supplied in this chat**.

## Open the site

- **Easiest:** double-click `index.html` in Chrome, Edge, Safari, or Firefox. The site is a self-contained HTML/CSS/JS project with local assets.
- **Recommended for development:** open the folder in VS Code and use Live Server, or run:

  ```bash
  cd LOMA_Interactive_Landing_Updated
  python3 -m http.server 8000
  ```

  Open `http://localhost:8000`.

There is no npm setup, React dependency, or build command. Google Fonts need an internet connection; system-font fallbacks work offline.

## Pages and sections

This is **one landing page**. The `Explore`, `Artists`, `Music`, and `Shop` navigation links scroll to named sections. No separate routes have been built (as requested).

- **Hero:** continuously spinning LP without click controls, floating music notes, animated type, and desktop parallax.
- **Explore:** your original 6-second YouTube-banner animation plays in a panoramic frame.
- **Artists:** the three uploaded, real publicity photographs are used in hoverable cards. Tap a card to open a portrait detail dialog.
- **Music:** interactive visual record selector. No audio files were provided, so it does not stream songs or pretend to play audio.
- **Poster series:** your original 3-panel MP4 is displayed as a looping promo without overlay buttons.
- **Shop:** CSS product mockups for a case and tee, clearly labeled conceptual merchandise (not an e-commerce store).

## Design system

- Fonts: **Montserrat, Archivo, League Spartan** via Google Fonts.
- Color: warm paper white, black, Loma orange, burnt orange.
- Responsive layout for desktop, tablet, and phone.
- Motion honors `prefers-reduced-motion`.

## Update content

- Copy, section content, and image paths: `index.html`.
- Layout, palette, sizes, motion keyframes: `styles.css`.
- Interactions, artist descriptions, video, record selector: `script.js`.
- Replacement assets: `assets/` (keep the filename or update the relevant HTML path).

## Source file notes

- The logo and vinyl are the assets the user uploaded. The cropped logo is included as `assets/loma-logo.webp` with the original at `assets/loma-logo-source.webp`.
- `assets/lorraine-ellison.webp` is the user's uploaded `Lorriane Ellison.webp`, renamed for consistency.
- The two user-supplied MP4 videos were re-encoded to smaller H.264 web files without adding any external music or footage; their visual content is preserved.
- The poster's *1967 concert* is a **fictional historical design concept**. It is not advertising an upcoming actual concert. Never add ticket-selling links without a genuine event.
- This is an independent student project, not an official commercial Loma Records website. Verify rights to publicly distribute the historic publicity portraits and label branding if you publish it.


## Update — simplified controls and labels

- Removed all decorative arrows from links, buttons, artist cards, badges, and music picks.
- Both hero calls to action have identical styling.
- The hero LP is a decorative, continuously spinning record; it no longer toggles play/pause when clicked.
- Removed the extra hero footer strip, vinyl click hint, and video-banner overlay text.
- Removed WATCH FILM and SAVE THE FILM controls; the poster-series animation remains embedded and loops automatically when visible.
- Original images and both videos are included in `assets/`.


## Shop images updated
The Shop section now uses assets/loma-phone-cases.webp and assets/loma-logo-shirt.webp, both provided by the designer. Images subtly zoom (CSS scale) on hover; there is no extra Shop card click functionality. Keep the two WebP files in the assets/ folder.
