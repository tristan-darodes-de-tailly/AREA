FROM node:alpine

WORKDIR /app

COPY package*.json /app/

RUN npm i

COPY . /app

EXPOSE 8081

CMD ["npm", "start"]
