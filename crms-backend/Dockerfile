# Use the official Node.js runtime as the base image
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json (if available) to the working directory
COPY package*.json ./

# Install application dependencies
RUN npm install --omit=dev

# Copy the rest of the application source code
COPY . .

# The application listens on port 3000
EXPOSE 3000

# Define the command to run the application
CMD [ "npm", "start" ]