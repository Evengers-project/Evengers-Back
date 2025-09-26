# FROM socle de base pour faire fonctoinner le code : node
FROM node:22-alpine as build
# creation du dossier de travail
WORKDIR /app
# mkdir app // cd app
# on s'assure que debian est bien à jour
# RUN apt-upgrade ~
# gestion du fuseau horaire

# copiezr les fichiers du projet
COPY package.json . 
# cp package.json .

# installer les dépendances nécessaires 

RUN npm install --omit=dev
# npm install --production

COPY . .

RUN npx prisma generate

RUN npm run build
# package.json // nodemodules // dist // src // prisma // 

FROM build as run

COPY --from=build /app/dist /app/dist
COPY --from=build /app/node_modules /app/node_modules
COPY package.json .

CMD ["npm", "run", "start:prod"]