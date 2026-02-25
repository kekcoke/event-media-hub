# 🎉 Event Media Hub

A real-time event photo/video sharing platform built with **Next.js 14 App Router**, **Supabase**, **Clerk**, and **Tailwind CSS**.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS + Shadcn/ui primitives |
| Auth | Clerk (magic-link + anonymous sessions) |
| Database | Supabase (Postgres) + Prisma ORM |
| File Storage | Supabase Storage |
| Realtime | Supabase Realtime (Postgres Changes) |
| Deployment | Vercel (primary) / Docker (hybrid) |
| Security | Magic-byte validation + optional VirusTotal |

## Quick Start

```bash
# 1. Install
npm install

# 2. Copy env
cp .env.local.example .env.local
# → fill in Supabase + Clerk credentials

# 3. Push DB schema
npm run db:push

# 4. Run
npm run dev
```

## Routes

| Path | Description |
|---|---|
| `/` | Landing page with QR code |
| `/upload?event=ID&entry=qr` | Guest upload portal (mobile-first) |
| `/live` | Live Wall — real-time masonry grid |
| `/admin` | Admin command center (auth required) |
| `/api/upload` | POST — multipart file upload |
| `/api/media/[id]/approve` | POST — approve media |
| `/api/media/[id]/reject` | POST — reject + delete media |
| `/api/media/[id]/like` | POST — increment likes |
| `/api/metrics` | GET — latest system metrics |
| `/api/health` | GET — health check |

## Supabase Setup

1. Create project at [supabase.com](https://supabase.com)
2. Create storage bucket named `event-media` (set to public)
3. Enable Realtime on the `Media` table
4. Copy URL + keys to `.env.local`

## Docker (Hybrid Deployment)

```bash
docker-compose up -d
```

See `docker-compose.yml` and `nginx/nginx.conf` for edge server config.

## CI/CD

Push to `main` → GitHub Actions runs lint → deploys to Vercel + builds Docker image.
See `.github/workflows/deploy.yml`.
