# Yash Sikarwar — Portfolio

[Live portfolio](https://yash-sikarwar.vercel.app/) · [Projects](https://yash-sikarwar.vercel.app/projects)

My personal site, built with Next.js 16, TypeScript and Tailwind CSS 4. It includes project pages, a GitHub activity calendar, light and dark themes, and a contact form.

## Run locally

Install [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/) with npm. Node.js 24 LTS is recommended. The minimum version is 20.9.0.

To **use this as a template**, [fork the repository](https://github.com/YashSikarwar28/Portfolio/fork) first. Replace `YashSikarwar28` in the clone URL with your GitHub username. If you just want to preview the site, run the commands as written.

```bash
git clone https://github.com/YashSikarwar28/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). You can preview the site without an `.env.local` file. Set up your own email account before testing the contact form.

## Make it yours

| What to change | Where to edit |
| --- | --- |
| Introduction, social links, experience and certifications | [app/page.tsx](app/page.tsx) |
| Projects, descriptions, links and screenshots | [lib/project-data.ts](lib/project-data.ts) and [public/](public/) |
| Profile photo and cover image | `public/portrait.webp` and `public/meadow.webp` |
| GitHub calendar username and author credit | [PortfolioControls.tsx](app/components/PortfolioControls.tsx) |
| Bio, tools and navigation | [About](app/about/page.tsx), [tools](lib/tools.ts), [sidebar](app/components/sidebar.tsx) and [footer](app/components/footer.tsx) |
| Colours, typography and spacing | [portfolio.css](app/portfolio.css) and [globals.css](app/globals.css) |
| Page title, social preview and site URLs | [layout.tsx](app/layout.tsx), [sitemap.ts](app/sitemap.ts) and [robots.ts](app/robots.ts) |

Search the whole project for `Yash`, `YashSikarwar28` and `yash-sikarwar.vercel.app` to catch remaining references. Replace this README’s title and live links too.

### Connect the contact form

1. In [EmailJS](https://www.emailjs.com/), connect your email service and create a template that delivers to your inbox.
2. Use `{{from_name}}`, `{{from_email}}`, `{{subject}}` and `{{message}}` in the template. Set Reply-To to `{{from_email}}`.
3. In [app/contact/page.tsx](app/contact/page.tsx), replace `publicKey`, `serviceId` and `templateId` with your own values. The form reads these directly from the file. Only use the **public** key here.
4. Open [localhost:3000/contact](http://localhost:3000/contact), send a test message and check your inbox.

## Deploy to Vercel

1. Stop the development server with `Ctrl+C` and run `npm run build` to check the production build.
2. Commit your changes and push them to your fork.
3. [Import your repository into Vercel](https://vercel.com/new), keep the Next.js defaults and select **Deploy**.
4. Update the site URLs listed above with your new domain and push again. Check the live project links and contact form.

The visitor counter is optional. To enable it, configure `NEXT_PUBLIC_VISITOR_COUNTER=enabled`, `KV_REST_API_URL` and `KV_REST_API_TOKEN` in Vercel and redeploy. Keep the token server-side.

## License

MIT
