# Image manifest

## Style anchor

The site uses warm cream surfaces, Nanum Barun Gothic text with Oswald uppercase section labels, a dark-brown emphasis section and hero, and one brand brown (#5A4636).

Match this direction for every new image: no faces — details (space, materials, hands, tools, light) or face-cropped consultation scenes from licensed stock, in soft warm daylight on cream, linen and light wood, optional dark-brown accent. No AI-generated faces or bodies of any kind, and no image presented as LIAN's actual building or rooms. All earlier AI-person images were removed on 2026-12-16; empty slots render nothing until a new image is saved.

## Generative slots

Main visual images are listed in `src/content/home-images.ts`; add a path there only after the file is saved. Alt text lives in `home.visual.slides` in all four dictionaries, in the same order.

| ID | Purpose | Output path | Ratio | Target pixels | Direction |
| --- | --- | --- | --- | --- | --- |
| IMG-01 | main visual (hero front layer) | `public/images/home/consultation.jpg` | 4:5 crop (xl), 3:2 crop (narrow) | 1000×667 source | **in place, 2026-12-16.** Licensed stock supplied by the site owner: doctor's hands pointing a pen at a form, client's folded hands, faces cropped out. Not LIAN's real doctor or room. Replace with a higher-resolution file (2000px wide or more) when available |
| IMG-02 | main visual 2 | `public/images/home/visual-2.jpg` | 21:9 | 2100×900 | daylight on a light-gray wall beside an empty chair; not a real LIAN room |
| IMG-03 | main visual 3 | `public/images/home/visual-3.jpg` | 21:9 | 2100×900 | sterile-packed instruments on a stainless tray, no blood, no needles |
| IMG-12A | blog: eyelid methods | `public/images/blog-1.jpg` | 4:3 | 1200×900 | surgical marking pen and ruler on white paper |
| IMG-12B | blog: recovery | `public/images/blog-2.jpg` | 4:3 | 1200×900 | currently a pink peony notebook (old palette); regenerate as cold compress and calendar on white |
| IMG-12C | blog: consultation questions | `public/images/blog-3.jpg` | 4:3 | 1200×900 | currently a cream armchair with peonies (old palette); regenerate as notepad with blank question list on light gray |

## Real supplied assets only

| ID | Paths | Requirement |
| --- | --- | --- |
| IMG-09 | `public/images/ba-before.jpg`, `public/images/ba-after.jpg` | consented real patient images with matched angle, lighting, expression, and documented timing |
| IMG-13 | `public/images/doctor-1.jpg` through `doctor-3.jpg` | actual doctor portraits |

Actual clinic interiors, equipment, credentials, testimonial people, or patient evidence must also be supplied rather than generated.

## Acceptance criteria

- Exact target ratio and safe crop for desktop and mobile
- No words, logo, watermark, UI, or pseudo-medical labels
- Realistic eyes, teeth, ears, hands, limbs, hair, and skin
- No recognizable celebrity or supplied-person imitation
- No clinical-result implication
- Palette and light follow the warm daylight close-up style anchor
- Important subject matter remains clear when center-cropped
- Selected project-bound asset is stored at the manifest path
