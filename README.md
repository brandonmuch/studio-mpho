# Studio Mpho

A premium editorial interior design website for Studio Mpho, based in Harare, Zimbabwe.

The site is structured to present residential and commercial interior design services, an approach to materials and space, and illustrative design directions. The design direction cards are concept studies, not completed client work.

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS 4
- Motion for React
- Lucide React

## Local development

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Run checks with:

```bash
npm run typecheck
npm run build
```

## Studio imagery

Add Stitch-generated images to `public/stitch/` using the exact names below. Keep the image files as JPG or change the matching paths in the site code.

- `home-hero.jpg`
- `home-residential.jpg`
- `home-commercial.jpg`
- `materials-still-life.jpg`
- `home-closing-detail.jpg`
- `about-material-studio.jpg`
- `about-material-detail.jpg`
- `contact-interior.jpg`
- `contact-materials.jpg`
- `contact-detail.jpg`
- `direction-warm-minimalist.jpg`
- `direction-warm-minimalist-detail.jpg`
- `direction-warm-minimalist-materials.jpg`
- `direction-contemporary-workplace.jpg`
- `direction-contemporary-workplace-detail.jpg`
- `direction-contemporary-workplace-materials.jpg`
- `direction-modern-retreat.jpg`
- `direction-modern-retreat-detail.jpg`
- `direction-modern-retreat-materials.jpg`
- `direction-hospitality-lounge.jpg`
- `direction-hospitality-lounge-detail.jpg`
- `direction-hospitality-lounge-materials.jpg`

All concept imagery must remain clearly identified as illustrative. Do not present these visual studies as completed Studio Mpho projects.

## Enquiry form

Before launch, set `NEXT_PUBLIC_CONTACT_EMAIL` to the studio's confirmed enquiry email in the deployment environment. The current form prepares an email using the visitor's email application; it does not store submissions in a database.
