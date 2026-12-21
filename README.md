# Tablecraft Export

A responsive three-page website built with Next.js App Router, JavaScript and Tailwind CSS.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Pages

- `/` — Home
- `/about` — About
- `/contact` — Contact and quote enquiry

## Configure quote enquiry email

The contact form sends submissions from the browser to `/api/enquiry`. The API route uses Resend to deliver the details to your sales inbox. Email credentials stay on the server and are not exposed to the browser.

1. Create a Resend account at https://resend.com and create an API key.
2. Copy `.env.example` to `.env.local`.
3. Set `RESEND_API_KEY` to your Resend API key.
4. Set `ENQUIRY_TO_EMAIL` to the inbox where you want to receive quote requests.
5. Set `ENQUIRY_FROM_EMAIL` to a sender address allowed by Resend. For production, verify your own domain in Resend and use an address on that domain. During initial testing, Resend's `onboarding@resend.dev` sender can be used subject to Resend's current test-recipient restrictions.
6. Restart the development server after changing environment variables.

Example `.env.local`:

```env
RESEND_API_KEY=re_your_actual_key
ENQUIRY_TO_EMAIL=sales@yourcompany.com
ENQUIRY_FROM_EMAIL=Tablecraft Export <quotes@yourverifieddomain.com>
```

Never commit `.env.local` or expose the Resend API key in a `NEXT_PUBLIC_` variable. Configure the same environment variables in your hosting provider before deploying. The form displays a success or error message after submission; successful submission means the email provider accepted the message, not that the recipient has read it.

## Before publishing

1. Replace the sample business details and contact information with verified company information.
2. Verify your sending domain with Resend and configure its required DNS records.
3. Add your real company address, phone number, export certifications and licensed product photography where appropriate.
4. Run `npm run build` before deployment.

## Photography

The site includes responsive tableware photography from third-party image hosts. An internet connection is required for those images. Replace demonstration photos with your own licensed product photographs before commercial launch.
