# Use official Node.js image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all source code
COPY . .

# Expose the Next.js port
EXPOSE 3000

# Build and start Next.js
RUN npm run build
CMD ["npm", "start"]
