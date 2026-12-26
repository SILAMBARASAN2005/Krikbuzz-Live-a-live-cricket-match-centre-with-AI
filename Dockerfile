FROM node:22-alpine
WORKDIR /app
COPY package.json .
RUN npm install --omit=dev
COPY . .
ENV DB_FILE=/data/krikbuzz.db
RUN mkdir /data
CMD ["node","server.js"]
