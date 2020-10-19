FROM node:12.18.0

ARG name="plusj"

WORKDIR /home/node/app

RUN npm install -g pm2

EXPOSE 3000

CMD ["pm2-runtime", "start", "src/index.js"]
