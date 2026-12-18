DANIELLE'S DESIGNS — LOCAL WEBSITE
==================================
HOW TO RUN WITH XAMPP ON WINDOWS
1. Extract this ZIP into C:\xampp\htdocs
2. Confirm there is a folder C:\xampp\htdocs\DaniellesDesigns
   containing index.html, style.css, app.js, content.js and assets.
3. In XAMPP Control Panel, start Apache.
4. Open http://localhost/DaniellesDesigns/
You can also double-click index.html. No server dependencies, build command,
PHP, database, internet connection, or npm required.

The website follows your provided Figma design. All product and photo imagery
is derived from the provided local source. Asset copies in this website are
web-optimized; see the earlier asset archive for original full-resolution files.
Every Figma font family is included as a local TTF from the Google Fonts
repository, together with its license. The Figma layer-by-layer font inventory
is in assets/fonts/font-inventory.txt. Work Sans and Inter use the exact design
weights from their variable fonts.

Desktop artboards are implemented as live HTML/CSS layers on their original
1920px coordinate system (home 1146px + 1080px sections, catalog 1080px
panels, About 2681px). The landing hero uses 1146 Figma pixels = 100vh on wide desktop windows.
All other sections and pages use 1080 Figma pixels = 100vh, preserving the
original height proportions of shorter footers and taller About sections.
In narrower windows the design also fits the available width. Extra
horizontal room is allocated to spacing and background panels, while
text and foreground images retain their original relative sizes. There is
a separate responsive layout for tablets and phones, automatically selected
based on viewport dimensions. Full-bleed side photographs use cover cropping;
other images retain the original Figma source crops. Complex gradients, masks and effects are CSS approximations.

Landing scroll: the first downward wheel gesture snaps to Accessorize
Everything. Further scrolling drives the sticky photo reveal and text slide
into Love in Every Stitch. The second frame snaps into place and the rest
of the page scrolls normally. Reduced-motion preferences disable this effect.

Catalog scroll: one wheel gesture advances or reverses one panel. The
three-color palette and timeline hold their positions; product artwork,
copy, and the dot scroll and fade. The palette changes via hard-edged rectangular wipes: top left-to-right,
bottom-left right-to-left, and bottom-right top-to-bottom.

Pages: landing, catalog (six products with original price and humorous
descriptions), About, Keychains, Contact, Review, Services, Donate, Privacy,
and social-link placeholders. The design's empty pages were extended using
its existing visual language.

The shopping bag supports quantities, removal and totals, but has no
checkout, payment, or order submission. Cart, contact messages and reviews
are stored only in this browser; contact messages can be downloaded as text.
No email is sent. The Etsy and Instagram links go to contact-oriented pages
until the actual profile URLs are supplied. Replace those with real URLs
when known. All testimonials in content.js are fictional design placeholders, marked
placeholder:true in the source. Replace with genuine, approved customer
reviews before publishing. The humorous founder story remains satirical.

RESPONSIVE LAYOUT
Tablet and phone layouts reflow the same content and individual Figma artwork.
The responsive breakpoint includes iPad portrait and landscape sizes.
Phones use an animated hamburger menu. Product palettes retain directional
wipes and scroll-linked motion in viewports with enough height; short screens
use full-height, unclipped product panels with native proximity snapping.
The feature photos and text use native scroll snapping and parallax travel,
rather than the desktop wheel-driven sticky sequence. Painting reveals work
by tap, hover or keyboard focus; the phone notification animates on scroll.

ABOUT PAGE
The paper is composited from the original Figma image with Linear Burn at
40% opacity. The silhouette masks use Multiply. Photographs, frame and
phone use parallel alpha-shaped Figma shadow effects. The animated scroll
badge follows the mouse in the About artboard; ordinary pointers remain
on controls, and the original scroll button remains for keyboard/touch.
Rotating text respects the reduced-motion preference. All primary menus
contain the same five links and use a left-to-right underline sweep. The
About painting pivots from an inset corner on hover/focus to reveal a
handwritten note. The phone notification animates into view on scroll;
its carrier name is RoboMobile.

EDITING
- content.js: text, product information, colors, prices, review examples.
- style.css: offline font faces and desktop styling.
- desktop.js: original desktop artboard layer positions, sizes, and styles.
- app.js: templates, navigation, cart and form behavior.
- responsive.js and responsive.css: tablet/phone rendering and motion.
- assets/: local images, icons and fonts.
No changes were made to the online Figma document.

LATEST LAYOUT REVISION
- New black logo traced from the supplied 225 × 225 image to editable
  SVG paths; 1024 × 1024 transparent PNG also included.
- Phone and tablet navigation uses a translucent SVG-masked G2 pill
  with a reserved header height, native scroll padding and hamburger on phones.
- The original desktop catalog scaling and vertical text/product motion
  are preserved. On phones and iPads only, vertical scroll drives sideways
  text/dot travel and unchanged vertical product travel; the stationary
  three-panel palette keeps its original directional wipes.
- All navigation shopping-cart controls now use the same outline cart icon.
- On exceptionally short viewports, full unclipped panels take precedence
  over sticky motion so all content remains accessible.
