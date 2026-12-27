# Contact form delivery

The homepage and contact page share the form in `src/components/ContactForm`. The
`/api/contact` Vercel function sends messages through Resend. The visitor's email
is set as the reply-to address. The recipient is controlled by the server.

## Configure delivery

1. Create a Resend account and verify a sending domain.
2. Set `RESEND_API_KEY`, `CONTACT_FROM`, and `CONTACT_TO` in the Vercel project
   environment. Use a sender on the verified domain and the desired inbox as
   the recipient. See `.env.example` for the format.
3. Redeploy after setting the variables. For local development, put the same
   values in an untracked `.env.local` and restart `npm start`.

Without these settings, submission displays an unavailable message and offers
a prefilled email link. No message is sent by the endpoint in that state.

The endpoint validates input, checks the request origin when present, and uses
a honeypot and best-effort per-instance rate limiting. For a public launch,
configure a shared rate limiter or Vercel firewall rules to cover multiple
serverless instances. Monitor delivery in the provider dashboard.

## Verification

Run `CI=true npm test -- --watch=false --runInBand --watchman=false` and
`node --test tests/contact-api.test.cjs`. Tests mock email delivery.
