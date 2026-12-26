# Next.js + FormSubmit starter (static export)

**A statically exported Next.js site with a contact form that actually sends.** No API route, no Server Action, no email provider: the form posts to [FormSubmit](https://formsubmit.app), a hosted form backend that emails you every submission, stores it and filters spam. Because there's no server code, it works with `output: "export"`.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/blackwoodenterprises/nextjs-formsubmit-starter&env=NEXT_PUBLIC_FORMSUBMIT_ENDPOINT&envDescription=Your%20FormSubmit%20form%20endpoint&envLink=https://formsubmit.app)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/blackwoodenterprises/nextjs-formsubmit-starter)

## What's inside

- Next.js App Router with `output: "export"`: `next build` writes plain HTML to `./out`
- [`app/contact-form.tsx`](app/contact-form.tsx): a client component with sending, success and error states
- Progressive enhancement: `action` and `method` keep the form working before hydration or without JavaScript
- Spam protection built in: a hidden honeypot field and a time-to-submit check
- Plain CSS with light and dark mode, no UI dependencies

## Get started

```sh
npx create-next-app@latest my-site --example https://github.com/blackwoodenterprises/nextjs-formsubmit-starter
```

Or clone this repo and run `npm install`.

1. Create a free form at [formsubmit.app](https://formsubmit.app) and copy its endpoint.
2. Set `NEXT_PUBLIC_FORMSUBMIT_ENDPOINT` in `.env.local`, or paste the endpoint into [`config.ts`](config.ts). It isn't a secret.
3. `npm run dev`, send a test message, then `npm run build` and deploy `out/` to any static host.

In the form's settings on FormSubmit, add your domain (and `localhost` for development) to the **domain allowlist** so only your site can submit.

## Learn more

- [How to build a Next.js contact form without API routes](https://formsubmit.app/guides/nextjs-contact-form)
- [AJAX form submission with fetch](https://formsubmit.app/docs/ajax-javascript)
- [More examples for every framework](https://github.com/blackwoodenterprises/formsubmit-examples)

FormSubmit's free plan includes 1 form and 50 submissions a month, with every integration and file uploads. [Pricing](https://formsubmit.app/pricing).

## License

MIT
