# MANNATTEES

Premium B2B garment manufacturing website for institutional uniforms, corporate wear, seasonal collections and custom apparel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Enquiry delivery

Set `MANNATTEES_ENQUIRY_WEBHOOK` to a webhook endpoint to receive form submissions. Without it, the API returns an explicit configuration error and does not report a false success.

## AI chat

Copy `.env.example` to `.env.local`, then add your OpenAI API key. The key stays on the server and is never sent to the browser. Chat replies use the OpenAI Responses API; without a key, visitors can still contact the team on WhatsApp.
