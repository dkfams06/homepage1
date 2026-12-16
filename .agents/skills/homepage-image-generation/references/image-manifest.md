# Image manifest

## Style anchor

The site uses white and light-gray surfaces, Pretendard headings with Oswald uppercase section labels, a dark-gray emphasis section and one brand blue (#1746A2). `public/images/hero.png` (pink peony editorial) belongs to the previous brand and is scheduled for replacement; do not use it as a style reference.

Match this direction for every new image: people-free details (space, materials, hands, tools, light) in clean daylight on white and light gray, optional small brand-blue accent. No AI-generated faces of any kind, and no image presented as LIAN's actual building or rooms. Every current image that shows a person is scheduled for replacement or removal.

## Generative slots

| ID | Purpose | Output path | Ratio | Target pixels | Direction |
| --- | --- | --- | --- | --- | --- |
| IMG-02 | philosophy | `public/images/philosophy.jpg` | 4:5 | 1200×1500 | calm consultation-inspired editorial detail; do not imply an actual clinic |
| IMG-03 | eyes category | `public/images/category-eyes.jpg` | 3:4 | 900×1200 | eye-focused beauty editorial, realistic skin |
| IMG-04 | nose category | `public/images/category-nose.jpg` | 3:4 | 900×1200 | profile or three-quarter face, natural proportions |
| IMG-05 | contour category | `public/images/category-contour.jpg` | 3:4 | 900×1200 | jawline and facial silhouette, restrained pose |
| IMG-06 | lifting category | `public/images/category-lifting.jpg` | 3:4 | 900×1200 | dignified mature adult, authentic skin texture |
| IMG-07 | skin category | `public/images/category-skin.jpg` | 3:4 | 900×1200 | healthy skin luminosity, natural daylight |
| IMG-08 | body category | `public/images/category-body.jpg` | 3:4 | 900×1200 | modest body silhouette, editorial rather than clinical |
| IMG-10 | body feature | `public/images/body-feature.jpg` | 4:5 | 1200×1500 | abstracted waist and body line with tasteful coverage |
| IMG-11 | inquiry | `public/images/inquire.jpg` | 4:5 | 1200×1500 | warmth, comfort, trust, and calm; not an actual staff member |
| IMG-12A | blog skin | `public/images/blog-1.jpg` | 4:3 | 1200×900 | skin detail editorial |
| IMG-12B | blog consultation | `public/images/blog-2.jpg` | 4:3 | 1200×900 | abstract consultation detail without real-clinic claims |
| IMG-12C | blog space/detail | `public/images/blog-3.jpg` | 4:3 | 1200×900 | neutral wellness interior detail, illustrative only |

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
