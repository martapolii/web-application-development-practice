const config = {
  env: process.env.NODE_ENV || 'development', 
  port: process.env.PORT || 3002,
  jwtSecret: process.env.JWT_SECRET || "YOUR_secret_key", 
  mongoUri: process.env.MONGODB_URI || "mongodb+srv://mpolish3:SpQqCzQxJf0S6zat@userstoriesdb.mxcpe.mongodb.net/UserStoriesDB?retryWrites=true&w=majority&appName=UserStoriesDB" ||
  process.env.MONGO_HOST ||
  'mongodb://' + (process.env.IP || 'localhost') + ':' + 
(process.env.MONGO_PORT || '27017') +
  '/mernproject' 
  }
  export default config
