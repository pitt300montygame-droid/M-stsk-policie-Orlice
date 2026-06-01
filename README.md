# MP Orlice Portal

Interní portál pro vedení MP Orlice.

Obsahuje:
- Next.js web
- Supabase přihlášení + databáze
- admin panel
- Discord reader bot

## Rychlý postup

1. Vytvoř projekt na Supabase.
2. V Supabase SQL editoru spusť soubor `web/supabase/schema.sql`.
3. Ve složce `web` vytvoř `.env.local` podle `.env.example`.
4. Spusť web:
   ```bash
   cd web
   npm install
   npm run dev
   ```
5. Pro bota:
   ```bash
   cd bot
   npm install
   cp .env.example .env
   npm start
   ```
