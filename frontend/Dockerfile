FROM node:20-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy application files
COPY . .

# Expose typical Vite port
EXPOSE 3000

# Start Vite dev server and expose it to the network
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
