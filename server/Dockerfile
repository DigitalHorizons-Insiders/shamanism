FROM node:22-slim

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install 

COPY . .

RUN mkdir -p logs && \
    chown -R node:node logs 

EXPOSE 8000

USER node

CMD ["npm", "start"]