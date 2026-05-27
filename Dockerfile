FROM node:22

LABEL language="nodejs"
LABEL framework="express"

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY public ./public
COPY server.js ./

EXPOSE 8080

CMD ["npm", "start"]
