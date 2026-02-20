# Берем Node.js образ
FROM node:18-alpine

# Создаем папку приложения
WORKDIR /app

# Копируем файлы зависимостей бэкенда
COPY backend/package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем ВЕСЬ проект
COPY . .

# Копируем фронтенд в папку static
COPY frontend/ ./public/

# Открываем порт 3000
EXPOSE 3000

# Запускаем сервер
CMD ["node", "backend/index.js"]