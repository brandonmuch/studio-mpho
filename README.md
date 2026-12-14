# Studio Mpho

A premium editorial interior design website for Studio Mpho, based in Harare, Zimbabwe.

The site presents residential and commercial interior design services, the studio's approach to space and materials, and a clear project enquiry path. It does not use a public project portfolio because client spaces are private and are not assumed to be available for publication.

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

Add Stitch-generated JPG files to `public/stitch/` using these exact filenames:

- `home-hero.jpg`
- `home-residential.jpg`
- `home-commercial.jpg`
- `materials-still-life.jpg`
- `home-closing-detail.jpg`
- `about-material-studio.jpg`
- `about-material-detail.jpg`
- `approach-material-studio.jpg`
- `approach-lighting-detail.jpg`
- `approach-spatial-plan.jpg`
- `contact-interior.jpg`
- `contact-materials.jpg`
- `contact-detail.jpg`
- `service-residential-bedroom.jpg`
- `service-residential-kitchen.jpg`
- `service-residential-detail.jpg`
- `service-commercial-workplace.jpg`
- `service-commercial-hospitality.jpg`
- `service-commercial-retail.jpg`

Use imagery as editorial material and atmosphere, not as a depiction of completed Studio Mpho client commissions. Avoid text, logos, watermarks and identifiable people.

A more detailed visual direction is in `public/stitch/IMAGE-GUIDE.md`.

## Enquiry form

Before launch, set `NEXT_PUBLIC_CONTACT_EMAIL` to the studio's confirmed enquiry email in the deployment environment. The current form prepares an email using the visitor's email application; it does not store submissions in a database.
