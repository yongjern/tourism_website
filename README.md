# Warisan Pahang

A bilingual heritage-tourism guide for Pahang, Malaysia, built with Next.js and designed for Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## AI travel guide

Open **Ask Warisan** from the homepage navigation or go directly to `/ask-ai`. The page and floating travel guide share the same chat service and work immediately with curated site data. To enable broader AI answers, configure an OpenAI-compatible Responses or Chat Completions endpoint:

```text
AI_CHAT_API_URL=https://provider.example/v1/responses
AI_CHAT_API_KEY=replace-with-a-server-secret
AI_CHAT_MODEL=replace-with-a-supported-model-id
```

The API key is used only by the server route. Chat history remains in the current browser session and is not persisted by this application.

For local development, copy `.env.example` to `.env.local`, replace the placeholders, and restart the development server. Keep `.env.local` private; it is excluded by `.gitignore`.

For Vercel, set these variables under **Settings → Environment Variables** for **Production**, then redeploy. Use the full endpoint URL, not the provider's base URL. The route uses the Responses API for URLs ending in `/responses`; existing Chat Completions URLs still work.

For [Fusheng Yunsuan](https://fushengyunsuan.cn/docs), set `AI_CHAT_API_URL=https://fushengyunsuan.cn/v1/responses`. Its guide uses `gpt-6.1-sol` for text requests; set `AI_CHAT_MODEL` to an exact ID available to your token group, as listed by the provider's authenticated `GET /v1/models` endpoint.

If the provider is not configured or a request fails, Ask Warisan returns HTTP 200 with `source: "site-guide"` and shows a labeled built-in reply. If Vercel logs an upstream 400, verify that the model supports the endpoint. Chat Completions requests include `temperature` and `max_tokens`; use the Responses endpoint if the model requires it. The route logs the upstream HTTP status and an allowlisted error category, not the raw response body. Check the provider's request logs for more detail.

For `unexpected_redirect`, `html_response`, or `invalid_json`, verify that `AI_CHAT_API_URL` points directly to the documented API endpoint, not a dashboard, login page, or base URL. The route does not follow redirects.

## Deploy

Import this folder into Vercel. Environment variables are optional unless broader AI answers are enabled. No external database is required.

Cormorant Garamond and DM Sans are bundled through Fontsource; the production build does not fetch fonts from Google.

## Data notes

Destination information is curated in `src/data/destinations.ts`. Prices and opening hours are indicative and should be confirmed with each operator before travel. Map links use OpenStreetMap. Landmark photos are stored in `public/media` as WebP and JPEG files. Use a case-sensitive `/media/` path in the destination's `image` field to update both its card and detail view. The footer links to `/origin-data` for available photo sources and credits. The Bukit Residen detail view also shows the former Pahang Club building. Destinations without a local photo still use remote editorial backgrounds.

The bilingual visitor facts in `src/data/visitorPlanning.ts` supply each place’s opening hours, fees, accessibility notes and official sources or contact links. Update the displayed review date after reviewing all the sources; it does not imply that operators confirmed every detail. Keep unknown details marked as unconfirmed and link both sources when official listings disagree.

Dining and accommodation suggestions for selected destinations are stored separately in `src/data/nearbyRecommendations.ts`. Dietary categories reflect the supplied recommendations, not verified halal certification. Accommodation links point to third-party listings, not confirmed availability or rates.

The **Plan your visit** section uses `src/data/itineraries.ts` for three half-day routes. Stop and leg times are planning estimates, not transport schedules; totals include breaks but exclude travel into town and the return journey. Check the linked operator timetables and venue access when updating a route.
