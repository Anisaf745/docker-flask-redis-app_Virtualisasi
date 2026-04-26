# Base image - gunakan versi spesifik untuk reproducibility
FROM node:18-alpine

# Set direktori kerja di dalam container
WORKDIR /app

# Copy package files dulu (untuk memanfaatkan Docker layer caching)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy source code aplikasi
COPY . .

# Deklarasikan port yang digunakan
EXPOSE 3000

# Command untuk menjalankan aplikasi
CMD ["npm", "start"]
