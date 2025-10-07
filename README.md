1.Install Tools
Install Node.js → nodejs.org
Install VS Code → code.visualstudio.com

👉 Check installation:
node --version
npm --version

2.Create Project Folder
mkdir mongoproj
cd mongoproj
npm init -y

This creates a package.json (keeps track of dependencies).

3.Install Dependencies
npm install express dotenv mongoose
npm install -D nodemon

express → server framework
dotenv → load environment variables (like DB passwords safely)
mongoose → MongoDB driver
nodemon → auto-restarts server

4.Setup package.json Scripts
Open package.json and replace scripts with:

"scripts": {
  "start": "NODE_ENV=production node server",
  "dev": "nodemon server"
}

mongoproj/
 ├── config/
 │   ├── db.js         # MongoDB connection
 │   ├── config.env    # Environment variables
 ├── models/
 │   ├── User.js       # User schema/model
 ├── server.js         # Main entry point
 ├── package.json

npm run dev

1.Express Server = Restaurant Host
Think of Express as the host at a restaurant:
Your server = The restaurant building
Express = The host who greets customers and directs them
Routes = Different sections of the restaurant (bar, dining area, patio)
Requests = Customers asking for service

2.MongoDB = Digital Filing Cabinet
Database = A filing cabinet that holds related documents
Collection = A drawer in the cabinet (e.g., "Users" drawer)
Document = A single file in the drawer (e.g., one user's information)

3.Mongoose = Organized Filing System
Mongoose = A smart filing system with rules
Schema = A template that says "Every user file MUST have these fields"
Model = A special helper that follows the schema rules to manage files

4.Async/Await = Coffee Shop Order
Imagine ordering coffee:
Async function = Placing your order and waiting for it
Await = Waiting patiently for your coffee instead of blocking the line
Promise = The barista saying "I'll make your coffee and bring it when ready"

Step 1: Project Setup
bash
# Create a new folder for your project
mkdir my-backend-project
cd my-backend-project

# Initialize a new Node.js project
# This creates package.json - your project's recipe book
npm init -y

# Install all the tools we need
npm install express mongoose dotenv
npm install -D nodemon
Step 2: Configure package.json
Open package.json and replace the "scripts" section:

json
{
  "name": "my-backend-project",
  "version": "1.0.0",
  "description": "My first backend with MongoDB",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.0",
    "mongoose": "^8.0.0",
    "dotenv": "^16.0.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.0"
  }
}

