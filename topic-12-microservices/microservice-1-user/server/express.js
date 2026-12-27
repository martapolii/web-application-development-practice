// import express
import express from 'express' 
//import modules
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
// import template
import Template from './../template.js'
// import UserStories routes
import userRoutes from './routes/userstories.routes.js'

const app = express() // this line needs to stay above the configuration of modules

// send template in response to a GET request for '/' route
app.get('/', (req, res) => {
  res.status(200).send(Template()) 
  })

// configure express to use body-parser as middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
  
// configure UserStories routes
app.use('/', userRoutes)
//configure modules
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(compress())
app.use(helmet())
app.use(cors())
//export express 
export default app