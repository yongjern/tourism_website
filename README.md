# Warisan Pahang

A bilingual heritage-tourism guide for Pahang, Malaysia, built with Next.js and designed for Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## AI travel guide

The floating travel guide works immediately with curated site data. To enable broader AI answers in Ask Warisan, configure an OpenAI-compatible chat endpoint that supports `gpt-6.2-sol`:

```text
AI_CHAT_API_URL=https://provider.example/v1/chat/completions
AI_CHAT_API_KEY=replace-with-a-server-secret
AI_CHAT_MODEL=gpt-6.2-sol
```

The API key is used only by the server route. Chat history remains in the current browser session and is not persisted by this application.

For local development, copy `.env.example` to `.env.local`, replace the API URL and API key placeholders, and restart the development server. Keep `.env.local` private; it is excluded by `.gitignore`.

For Vercel, open the project dashboard, then go to **Settings → Environment Variables**. Configure `AI_CHAT_API_URL` and `AI_CHAT_API_KEY`, set `AI_CHAT_MODEL` to the exact model ID your provider accepts (`gpt-6.2-sol` if supported), and redeploy the project. Use the complete chat-completions endpoint rather than only the provider's base URL.

If the AI provider is not configured or a provider request fails, Ask Warisan shows a labeled reply from the built-in Pahang guide. Provider failures are still logged on the server. If Vercel logs `AI provider returned 400`, check that the endpoint and model ID match your provider's documentation. For `unsupported_parameter` or `unsupported_value`, check whether the selected model accepts `temperature` and `max_tokens`. The route logs only the upstream status and a recognized error category from the response, not its raw body. For `unclassified`, check the provider's request logs for details.

For `unexpected_redirect`, `html_response`, or `invalid_json`, verify that `AI_CHAT_API_URL` points directly to the provider's documented chat-completions API, not its dashboard, login page, or base URL. The route does not follow redirects. Update the **Production** variable and redeploy after correcting the URL.

## Deploy

Import this folder into Vercel. Environment variables are optional unless broader AI answers are enabled. No external database is required.

Cormorant Garamond and DM Sans are bundled through Fontsource; the production build does not fetch fonts from Google.

## Data notes

Destination information is curated in `src/data/destinations.ts`. Prices and opening hours are indicative and should be confirmed with each operator before travel. Map links use OpenStreetMap. Landmark photos are stored in `public/media` as WebP and JPEG files. Use a case-sensitive `/media/` path in the destination's `image` field to update both its card and detail view. The footer links to `/origin-data` for available photo sources and credits. The Bukit Residen detail view also shows the former Pahang Club building. Destinations without a local photo still use remote editorial backgrounds.

The bilingual visitor facts in `src/data/visitorPlanning.ts` supply each place’s opening hours, fees, accessibility notes and official sources or contact links. Update the displayed review date after reviewing all the sources; it does not imply that operators confirmed every detail. Keep unknown details marked as unconfirmed and link both sources when official listings disagree.

Dining and accommodation suggestions for selected destinations are stored separately in `src/data/nearbyRecommendations.ts`. Dietary categories reflect the supplied recommendations, not verified halal certification. Accommodation links point to third-party listings, not confirmed availability or rates.

The **Plan your visit** section uses `src/data/itineraries.ts` for three half-day routes. Stop and leg times are planning estimates, not transport schedules; totals include breaks but exclude travel into town and the return journey. Check the linked operator timetables and venue access when updating a route.
