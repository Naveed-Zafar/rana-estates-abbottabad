# Rana Estates Abbottabad

Review-ready multilingual real estate website for **Rana Aqeel Zafar**, a property dealer in Abbottabad, Pakistan.

The site is built as a lightweight static frontend with no backend and no database. It is ready to deploy to Vercel for an owner review link.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Static sample property data
- Frontend-only language switching
- Frontend-only WhatsApp inquiry flow

## Local Development

Install dependencies:

```bash
npm install
```

Run the local dev server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

If another project is using port 3000 or 3001, run on port 3002:

```bash
npm run dev -- --port 3002
```

## Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run start -- -p 3002
```

Open:

```txt
http://localhost:3002
```

## Vercel Deployment

1. Create a new GitHub repository, for example `rana-estates-abbottabad`.
2. Push this project to GitHub:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/rana-estates-abbottabad.git
git push -u origin main
```

3. Go to [Vercel](https://vercel.com).
4. Click **Add New Project**.
5. Import the GitHub repository.
6. Keep the default Next.js framework settings.
7. Click **Deploy**.
8. Share the generated Vercel preview URL with Rana Aqeel Zafar for review.

After approval, connect the custom domain in Vercel project settings.

## Change WhatsApp Number

Edit:

```txt
lib/site-data.ts
```

Change:

```ts
whatsappNumber: "923001112233"
```

Use international format without `+`, spaces, or dashes. For example, `+92 300 1234567` becomes:

```ts
whatsappNumber: "923001234567"
```

## Edit Translations

All visible website text is centralized in:

```txt
lib/translations.ts
```

Supported languages:

- English
- Urdu
- Pashto
- Punjabi
- Hindko

Urdu, Pashto, Punjabi, and Hindko use RTL layout. The Hindko translation includes a code comment reminding the team to review it with a native Abbottabad/Hindko speaker before publishing.

## Add Properties Later

Property text is in:

```txt
lib/translations.ts
```

Property images are in:

```txt
lib/site-data.ts
```

To add a property:

1. Add a new property entry to each language under `translations.[language].properties.items`.
2. Add a matching image URL to `propertyImages` in `lib/site-data.ts`.
3. Keep the property order the same in every language so each translated card uses the correct image.

## Notes

- No backend is included.
- No database is included.
- Contact form opens WhatsApp with the typed inquiry details.
- Property inquiry buttons open WhatsApp with a prefilled property-specific message.
