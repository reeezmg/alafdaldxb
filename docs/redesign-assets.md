# Local website rebuild

Status: local draft. Do not push or deploy without the user's explicit approval.

## Design and market references

- https://hushoffice.com/ - product-led browsing, large imagery, use-case storytelling.
- https://thesonichive.com/ - immersive opening, clear product families and enquiry journeys.
- https://modest.ae/portable-toilets-ablutions/ - UAE sale/rental and sanitation/ablution context.
- https://goodway.ae/divisions/portable-cabins - UAE site-office, welfare and accommodation context.
- https://www.ikabin.com/ - UAE acoustic-workspace category context.

All website copy is written for Al Afdal. Competitor specifications, certifications, prices, warranties and customer claims are not represented as Al Afdal facts. Generated images are illustrative concepts. The Three.js model is a procedural design concept, not a production CAD model.

## Image generation

Mode: built-in ImageGen. Generated PNGs were converted to WebP in the project. Existing originals are retained.

### public/assets/hero-architectural-scene.webp

Use case: compositing. Asset type: full-bleed architectural website hero, landscape 16:9. Input image is the modular meeting cabin product reference; preserve its graphite rounded frame, warm interior meeting table and chairs, glazed front and side window. Stage this cabin realistically on the RIGHT HALF of a spacious contemporary workplace atrium in Dubai, polished light concrete floor, expansive floor-to-ceiling windows at right, warm natural morning sunlight, restrained greenery, high architectural ceiling. The LEFT HALF should show darker shadowed architectural wall and quiet open floor, uncluttered negative space for a white website headline added later. Eye-level professional architectural photography, sophisticated contrast, realistic materials, premium editorial campaign, generous environmental context, complete cabin visible and physically grounded. No people, no text, no logos, no watermarks. This is an illustrative architectural scene, not an actual client project. Wide composition, hero background with enough safe room around cabin for responsive crops.

### public/assets/concept-focus-pod.webp

Use case: product-mockup. Create an original premium architectural product rendering of a single-person acoustic office pod, graphite exterior with restrained red vertical accent, large clear glass door, warm quiet interior with small desk and upholstered stool, integrated ceiling lighting, indoor commercial workspace setting with soft grey floor and distant leafy plants. Full pod visible in three-quarter view, generous room around it, portrait-friendly central framing in a landscape 3:2 image. Photorealistic PBR materials, cinematic soft daylight, contemporary Dubai design showroom. No people, logos, words, certification marks, watermarks. Illustrative design concept, no specific performance claims.

### public/assets/concept-site-office.webp

Use case: product-mockup. Original premium architectural rendering of a contemporary prefabricated site office in the UAE, long single-storey white and graphite modular building, elegant glazed windows and one accessible entrance with short platform, restrained slim red trim, clean paved desert-edge project site, desert planting, warm morning light. Front three-quarter view, whole unit visible, wide 3:2 composition. Refined realistic metal panels and glazing, high-end architecture photography style. No people, construction logos, text, watermarks or certification marks. Illustrative concept not an actual project.

### public/assets/concept-welfare.webp

Use case: product-mockup. Original premium product rendering for UAE modular welfare facilities: a clean contemporary white prefabricated sanitation and ablution block with three separate entrance doors, small frosted high-level windows, subtle graphite details and restrained red roof-edge trim, easy-clean access platform, discreet external plumbing equipment tucked at rear. Paved neutral outdoor UAE courtyard, low desert planting, soft daylight, entire single-storey unit in three-quarter view, wide 3:2 composition with generous margins. Photorealistic architectural materials. No people, text, logos, labels, watermarks or invented certification. Illustrative design concept.

## Validation

Production build passed. Browser checks cover navigation, product and use-case filters, ZPods selector, FAQ, WebGL rendering and finish/roof/door/camera controls, image and anchor loading, and overflow at 375, 390, 768, 1024 and 1440 pixels. The enquiry form prepares an email in the visitor's mail app; it is not a server-backed submission service. The 3D engine loads only when the visitor starts the studio.


## December 19 multipage rebuild

The active application is now in `src/site/` with React Router and the stylesheet `src/site/design.css`. Earlier single-page components remain in the repository but are not imported by the active application.

36 substantive routes: company homepage; ZPods homepage, collection, six model details, features, rental, studio, use cases and six application details; solutions index and twelve solution details; company story, portfolio, resources and contact. Unknown routes show a recovery page. `vercel.json` prepares deep-link handling for a future approved deployment.

### Company profile assets

Source: user-supplied `D:/Downloads/Al-Afdal-Company-Brochure-Cream-Edition.pdf` (64 pages). Embedded images were extracted, resized and encoded as WebP without removing the embedded Al Afdal branding. Originals were not altered. A web-optimized copy of the profile is available at `/Al-Afdal-Company-Profile.pdf`.

`public/assets/portfolio/`: six product visuals (S, SM, M, ML, L, WORK); executive, joinery and commercial interiors; installed and meeting pods; VIP exterior and interior; twin toilets, ablution, multi-cubicle and mobile facilities; prayer hall, detached staff cabin, security cabin, workforce accommodation concept; facade, timber cabin, container offices, delivery, shelter and storage.

Product descriptions follow the profile, especially pp. 13-19 and 24-62. Capacities for ML and L follow the supplied collection posters and remain subject to the selected configuration. No competitor performance, certifications, customer counts, lead times or prices are claimed. Education, home, hospitality and event pages describe proposed applications to review with the team.

### Motion and 3D

Original procedural Three.js meeting-pod design study: rounded facade, glass, side and back panels, slatted rear wall, sofa seating, table, display, lighting and base. The roof, sides, back and front separate in response to scrolling, then reassemble. The studio supports pointer rotation, zoom, four colour directions, exploded view and camera reset. This is a design concept, not product CAD. Three.js is loaded when the viewer nears the viewport; rendering pauses outside it. Reduced-motion preferences disable automatic scroll motion and entrance effects. WebGL failure retains a product image.

Original GSAP heading entrances, CSS section reveals, animated capability strip, subtle product float and hover transitions. SonicHive and Hushoffice remain design references; their CSS, copy, media and 3D assets are not copied.

### Validation

- Production build passed (Vite). Three.js is a separate lazy-loaded chunk.
- Chrome desktop 1440x1000 and mobile 390x844 checks passed for 36 pages and all loaded images.
- Desktop dropdown and Escape; mobile nested menu and route closing; collection filters; route prefilled enquiry; WhatsApp preparation without sending; reduced-motion pages; horizontal overflow checks passed.
- Real WebGL canvas rendered. Shell colour, exploded view and scroll-driven separated model visually inspected.
- Browser captures: `tmp/design-qa/rebuild-home.png`, `rebuild-zpods.png`, `rebuild-exploded.png`, `rebuild-studio.png`, `rebuild-mobile.png`.
- User approval is still required before any GitHub push or deployment.

## GitHub publication

User authorized a GitHub push without deployment. `vercel.json` sets `git.deploymentEnabled` to `false` to prevent automatic Vercel Git deployments. Restore automatic deployment only after user approval.

The profile download was optimized to 150 dpi / JPEG quality 82 for web delivery. All 64 pages and extracted text were verified unchanged; the user-supplied source remains untouched.
