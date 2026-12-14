# React Bits Pro component setup

The React Bits Pro Starter registry is configured in `components.json` and reads its bearer token from `REACTBITS_LICENSE_KEY`. Keep the real value in your local `.env.local` file; do not commit it.

From the project root, add the key to `.env.local`:

```dotenv
REACTBITS_LICENSE_KEY=your-license-key
```

Then run the official registry installs:

```bash
npx shadcn@latest add @reactbits-starter/animated-list-tw
npx shadcn@latest add @reactbits-starter/depth-card-tw
```

This repository currently includes locally authored components at `components/ui/animated-list.tsx` and `components/ui/depth-card.tsx` that implement the public behaviours needed by the pages. They are not copied from the private Pro registry. The commands above install the official licensed variants and may replace those local files; check their prop APIs before overwriting the current page integrations.
