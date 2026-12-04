# Plot Sale (Next.js)
1. npm install
2. cp .env.example .env   (edit values; AUTH_SECRET: `openssl rand -base64 32`)
3. npx prisma db push
4. npm run dev  -> http://localhost:3000 ; admin at /admin
Production: npm run build && npm start
