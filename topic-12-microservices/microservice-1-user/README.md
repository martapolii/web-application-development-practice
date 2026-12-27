Marta Polishchuk
301432299
COMP229 Sec. 408
Midterm Test

These are the steps I used to configure the Node, Express application.
(Followed steps in PPT from week 4 module 3: Setting up Mongoose and connecting to MongoDB-Latest)
(For troubleshooting - used extensive debugging experience from assignments 1 and 2)

Creating an Express app:
1. create folder
2. create server.js file
run:
  - npm init
  - npm install express
  - npm install nodemon
  - npm install --global yarn

4. create folders/files for MERN stack 

3. create .babelrc and configure Babel: 2:02
  {
  "presets": [
  ["@babel/preset-env", 
  {
  "targets": {
  "node": "current" 
  }
  } 
  ],
  "@babel/preset-react" 
  ],
  "plugins": [
  "react-hot-loader/babel" 
  ]
  }
  
  - run:  yarn add --dev @babel/core babel-loader @babel/preset-env

  4. define server-side configuration-related variables in config.js

  5. create .env to store environmental variables (if publishing code with git add to .gitignore)
  
  6. run scripts 
  add: "dev": "nodemon server.js" to package.json
  add: "type":"module" to package.json

  run yarn dev

  7. configure express
  yarn add express
  - import + configure in express.js

- add modules/dependencies to handle HTTP requests:
yarn add body-parser 
yarn add cookie-parser 
yarn add compression 
yarn add helmet 
yarn add cors 
- update express.js to import and configure these modules

8. implement the server in server.js
  at this point npm run dev runs the website at localhost:3000, displaying message: {"message": "Welcome to User application."}

9. setting up Mongoose 
yarn add mongoose
- import mongoose in server.js
- configure it to use ES6 native promises and handle the connection to MongoDB

10. add a template.js file so that a simple html document renders on the browser 
- update express.js to serve it at the root

11. add connection string to .env
- install dotenv to use environment variables: npm install dotenv
- import dotenv in server.js
** I ended up adding the connection string directly to config.js because dotenv was giving me too much trouble, and time is tight for this midterm. I deleted .gitignore and .env
- update server.js to accomodate config and mongoUri

- at this point localhost300 displays 'hello world" from template.js



# Controller and UserStories Route file 
controller: index.js
route file: user-stories.routes.js
(Followed steps in PPT from week 5 module 2: REST API-SUMMARY SLIDE)
- import and configure routes file in express.js

- code the UserStories Route file for handling the specified requests
- code the controller with the methods for the routes
- add an error handler (error.controller.js)

yarn add lodash - used when updating

- update express.js with more middleware
- run Yarn add method-override

- at this point I realized I need a model, defined a schema in user.model.js

- tested my requests with Postman