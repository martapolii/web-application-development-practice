//create a model for the user stories 
import mongoose from 'mongoose';


const UserSchema = new mongoose.Schema({
//title
title: {
type: String,
required: true
},

//description
description: {
type: String,
required: true
 },

//priority
priority: {
type: Number,
required: true,
enum: [1, 2, 3]
},

//category
category: {
type: String,
required: true,
enum: ['feature', 'bug']
}
});

const User = mongoose.model('User', UserSchema);
export default User;
