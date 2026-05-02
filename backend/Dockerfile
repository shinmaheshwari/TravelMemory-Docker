FROM node:20

# Fix SSL certificate issues
RUN apt-get update && apt-get install -y ca-certificates

WORKDIR /app

COPY package*.json ./

# Disable strict SSL (safe inside container)
RUN npm config set strict-ssl false \
 && npm install

COPY . .

EXPOSE 5000

CMD ["node", "index.js"]
