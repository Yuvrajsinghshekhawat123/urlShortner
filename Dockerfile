#Use Node base image
FROM node:latest

#Create app directory inside container
WORKDIR /app

#Copy package files first (for dependency caching)
COPY package*.json ./



# Install dependencies
RUN npm install



# Copy all your project files
COPY . .



# Expose the port your app runs on
EXPOSE 3000


# Start your Node app
CMD ["npm", "run", "dev"]

