FROM node:lts-alpine3.23 AS dev-deps
WORKDIR /app
COPY package.json ./
RUN npm install

FROM node:lts-alpine3.23 AS builder
WORKDIR /app
COPY --from=dev-deps /app/node_modules ./node_modules
COPY . .
# RUN yarn test
RUN npm run build

FROM nginx:1.23.3 AS prod
EXPOSE 80
# Asegúrate de que la ruta sea la correcta (algunos Angular usan /dist/nombre-app)
COPY --from=builder /app/dist/mf-shell/browser /usr/share/nginx/html
# No borramos el default.conf aquí, lo haremos vía Kubernetes
CMD [ "nginx","-g","daemon off;"]






