// controller methods
import User from '../models/user.model.js'
import extend from 'lodash/extend.js'
import errorHandler from './error.controller.js'


//GET - Read/get all user stories 
const read = async (req, res) => {
  try {
    const userStories = await User.find(); 
    res.status(200).json(userStories); 
  } catch (error) {
    res.status(500).json({
      error: 'Could not retrieve user stories'
    });
  } 
};

//POST - Create/add a new user story
const create = async (req, res) => { 
const user = new User(req.body) 
try {
await user.save()
return res.status(200).json({ 
message: "Successfully created user story!"
})
} catch (err) {
return res.status(500).json({
error: errorHandler.getErrorMessage(err) 
});
} 
};

// PUT - Update a user story by ID
const update = async (req, res) => { 
  try {
  let user = req.profile
  user = extend(user, req.body); 
  user.updated = Date.now(); 
  await user.save()
  res.json(user) 
  } catch (err) {
  return res.status(500).json({
  error: errorHandler.getErrorMessage(err) 
  });
  } 
  };

  //DELETE -  remove a user story by ID
  const remove = async (req, res) => { 
    try {
    let user = req.profile
    let deletedUser = await user.deleteOne(); 
    res.json(deletedUser) 
    } catch (err) {
    return res.status(500).json({
    error: errorHandler.getErrorMessage(err) 
    });
    } 
    };

//middleware to find user story by ID and populate req.profile
const userByID = async (req, res, next, id) => {
  try {
    let user = await User.findById(id);
    if (!user) {
      return res.status(400).json({
        error: 'User story not found'
      });
    }
    req.profile = user;  
    next();
  } catch (error) {
    return res.status(400).json({
      error: 'Could not retrieve user story'
    });
  }
};


export default { read, create, update, remove, userByID };











