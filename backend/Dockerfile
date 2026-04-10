FROM node:20-alpine

WORKDIR /app

# Install dependencies first for better caching
COPY package*.json ./
RUN npm ci

# Copy the rest of the application
COPY . .

# Ensure data directory exists with correct permissions
RUN mkdir -p data

EXPOSE 4000

# Start the server
CMD ["npm", "start"]
