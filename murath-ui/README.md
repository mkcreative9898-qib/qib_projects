# Murath Computer Technologies

Marketing site for Murath Computer Technologies, Dar es Salaam. Tagline: Solutions Today, Technology Tomorrow.

Phone: 0768715167. Email: info@murathtech.co.tz.

## sis2-ui was not available

This folder is not a copy of sis2-ui. A search did not find that project:

- It is not on this machine, and it is not a sibling of this repository.
- The GitHub account `mkcreative9898-qib` only has `qib_projects`.
- Other GitHub accounts this environment can read (`jacksonsilas60-arch`, `PO-RALG`) have no `sis2-ui` repository.
- A code search for the exact name `sis2-ui` returned no matches.
- The Origin namespace `qib-karume` has no repositories.

What is here instead is a new Vue 3 + Vite + Vue Router + Pinia app, with the layers a Django-backed SIS frontend usually has:

```text
murath-ui/
├── .env.example
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── murath-banner.png
│   └── murath-logo.png
└── src/
    ├── api/            axios client (credentials + Django CSRF)
    ├── assets/
    ├── components/
    ├── content/        company facts and the four services
    ├── layouts/
    ├── router/
    ├── services/       placeholder Django resource paths
    ├── stores/         Pinia (catalog, inquiry)
    └── views/          Home, Services, About, Contact
```

## Scripts

```bash
cd murath-ui
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Django API URL

The client reads `VITE_API_BASE_URL` and defaults to `http://localhost:8000`.

```bash
cp .env.example .env
```

Set the origin only. Do not put secrets in this file. Vite exposes only `VITE_*` variables to the browser.

```bash
VITE_API_BASE_URL=http://localhost:8000
```

The axios client in `src/api/client.js` sends cookies (`withCredentials`) and the Django CSRF header (`csrftoken` cookie, `X-CSRFToken` header). Before a contact post it requests `GET /api/csrf/` when that cookie is missing.

For a Vite dev server on another port, the Django app needs `CORS` with credentials and `CSRF_TRUSTED_ORIGINS` that include the UI origin. No secret values belong in this frontend.

## API resource paths

Defined in `src/services/resources.js`. These are placeholders for the Django backend. Marketing pages render the local catalog in `src/content/site.js` so the site still reads correctly when the API is down. The contact form is the call that posts.

| Method | Path | Use |
| --- | --- | --- |
| GET | `/api/services/` | List services |
| GET | `/api/services/<id>/` | One service |
| GET | `/api/csrf/` | Set the `csrftoken` cookie |
| POST | `/api/inquiries/` | Contact form |

Inquiry JSON:

```json
{
  "name": "required string",
  "email": "required string",
  "phone": "optional string",
  "service": "optional slug: systems, consultations, supplies, or graphics",
  "message": "required string"
}
```

If the API is down, times out, or refuses the post, the form shows that the inquiry was not sent and repeats the phone number and email.
