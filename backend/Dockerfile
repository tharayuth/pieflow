FROM node:20-alpine AS development

RUN apk add --no-cache openssl

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY prisma ./prisma/

COPY . .

EXPOSE 3737

CMD npx prisma generate && npx prisma db push --skip-generate --accept-data-loss && npm run dev
