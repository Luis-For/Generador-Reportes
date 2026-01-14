FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# Genera Prisma client si lo usas
RUN npx prisma generate || true

RUN npm run build

# Verifica que dist/ existe
RUN ls -la dist/

EXPOSE 3000

CMD ["node", "dist/main.js"]
