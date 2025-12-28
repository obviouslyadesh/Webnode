# Use Node.js version 20 as the base image
FROM node:20

# Create a folder inside the container for our code
WORKDIR /usr/src/app

# Copy package files first to install dependencies
COPY package*.json ./

# Install the libraries (Express, MongoDB) inside the container
RUN npm install

# Copy the rest of your code (index.html, server.js)
COPY . .

# Open port 3000 for our web server
EXPOSE 3000

# Start the server
CMD ["node", "server.js"]