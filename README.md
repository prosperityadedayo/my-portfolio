# Prosperity Adedayo, portfolio

Built with Next.js, TypeScript and plain CSS. No UI or 3D libraries.

## Run it

You need Node.js 20.9 or newer (`node -v` shows yours).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Contact form

The form sends messages through [Web3Forms](https://web3forms.com).

1. Copy `.env.example` to `.env.local`.
2. Paste your access key after `NEXT_PUBLIC_WEB3FORMS_KEY=`.
3. Restart `npm run dev`.

On Vercel, add the same variable under Settings, Environment Variables, then redeploy.
Without a key, the form tells visitors to email you instead.

## Change the content

| To change | Edit |
|---|---|
| Projects, their order and text | `lib/projects.ts` |
| Services and their pages | `lib/services.ts` |
| Name, email, links, site address | `lib/site.ts` |
| Your story and facts | `app/about/page.tsx` |
| Home page headline | `app/page.tsx` |
| Process, questions and answers | `app/services/page.tsx` |
| Colours, type and spacing | top of `app/globals.css` |
| Images | `public/images` |
| The menu on phones | `components/phone-menu.tsx` |

The first four projects in `lib/projects.ts` show on the home page.

## Search engines

- Search titles and descriptions: `seo` in `lib/projects.ts` and `lib/services.ts`, and the top of each page file.
- Structured data: `lib/seo.ts`. Your public profiles: `lib/site.ts`.
- Sharing previews: `public/images/og`, 1200 by 630, named after the page. A new project needs one.
- After changing content, update `updated` in `lib/site.ts`. The sitemap uses it.
- Moving to your own domain: change `url` in `lib/site.ts`, then redirect the old address in Vercel.
- **Keep** `public/google95daa1a541bbebdc.html` and `verification` in `app/layout.tsx`. Search Console needs them.

## Refresh the GitHub figures

Open https://github.com/users/prosperityadedayo/contributions, run this in the browser
console, and paste the result into `days` in `lib/github.ts`. Update the total and date too.

```js
[...document.querySelectorAll("td[data-date]")]
  .sort((a, b) => a.dataset.date.localeCompare(b.dataset.date))
  .map((day) => day.dataset.level).join("")
```

## Check before you deploy

```bash
npm run lint
npm run build
```

## Credits

City list from [city-timezones](https://www.npmjs.com/package/city-timezones) (MIT).
Land outline from [Natural Earth](https://www.naturalearthdata.com).
Host Grotesk is under the SIL Open Font License, included in `fonts`.
