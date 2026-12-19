<img src="public/favicon.svg" width="64" alt="Project Hive logo">

# Project Hive

The website of Project Hive, a service that supports college students with academic projects, IEEE-format papers, presentations and viva preparation.

It is a single long page with an inquiry form that emails each request to the team.

![The home page: a yellow hero reading Build, Research, Present, Succeed next to four hexagons](docs/home.png)

| Projects | Pricing | Contact |
| --- | --- | --- |
| ![Project cards with category filters](docs/portfolio.png) | ![Three pricing cards](docs/pricing.png) | ![The inquiry form](docs/contact.png) |

## Features

- **One page, many addresses.** Links such as `/services`, `/pricing` and `/contact` open the home page at that section.
- **Project gallery** with filters by category, such as AI, MERN, Java and Blockchain.
- **Inquiry form.** Checks the required fields and the email format again on the server, then sends a formatted email through Resend. Replies go to the student if they gave an address.
- **Works on phones**, with a collapsible menu.
- **Respects reduced motion.** Animations are toned down for visitors who ask their device for less movement.

## Built with

- React, TypeScript and TanStack Start, which renders pages on the server
- Tailwind CSS and Radix UI components
- Motion for animation
- A Vercel function and [Resend](https://resend.com) for the inquiry emails

The first version was started in [Lovable](https://lovable.dev), and the repository is still connected to it.

## Run it

You need Node.js and npm.

```sh
git clone https://github.com/Sathvik-Dandu/Project-Hive.git
cd Project-Hive
npm install
npm run dev
```

Other commands: `npm run build`, `npm run preview`, `npm run lint`.

The inquiry form does not send under `npm run dev`, because `api/contact.ts` is a Vercel function. To try it locally, run the project with the [Vercel CLI](https://vercel.com/docs/cli) (`vercel dev`).

## Settings

Set these in the Vercel project, or in a local `.env` file, which git ignores:

| Variable | Needed | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Sends the inquiry emails |
| `RESEND_FROM_EMAIL` | No | Sender address; defaults to Resend's test address |

## Where things are

| Path | What it holds |
| --- | --- |
| `src/lib/site-data.ts` | Most of the site's text: services, projects, FAQs, contact details |
| `src/components/sections/` | One file for each section of the page |
| `src/components/site/` | Navigation bar, footer, logo and shared pieces |
| `src/routes/` | The page, and the addresses that lead to its sections |
| `api/contact.ts` | The inquiry form's server code |
