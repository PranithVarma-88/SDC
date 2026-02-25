FROM node:18-alpine

WORKDIR /app

# install deps
COPY package*.json ./
RUN npm ci --only=production

# copy source
COPY . .

ENV PORT=5000
EXPOSE 5000

CMD ["node", "server.js"]
