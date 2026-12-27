//implement the server 
import config from '../config/config.js' 
import app from './express.js'

// MONGOOSE //
import mongoose from 'mongoose';
mongoose.Promise = global.Promise //handle ES6 promises
// handle the databse connection: 
mongoose.connect(config.mongoUri, { useNewUrlParser: true, //config.mongoUri retrieves the URI of the database from config.js
//useCreateIndex: true, // comment these two lines out after adding config file 
//useUnifiedTopology: true 
} )
	mongoose.connection.on('error', () => {
	throw new Error(`unable to connect to database: ${config.mongoUri}`) 
	})



// Server side rendering
app.get("/", (req, res) => {
res.json({ message: "Welcome to User application." });
});
app.listen(config.port, (err) => { 
if (err) {
console.log(err) 
}
console.info('Server started on port %s.', config.port) 
})
