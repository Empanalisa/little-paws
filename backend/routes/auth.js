// register, login routes

import express from 'express';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  //read the username and password
  const { username, password } = req.body;
  //if one is missing, answer 400
  if(!username || !password){
    return res.status(400).json({message: 'Username and password are required.'}) //return to stop everything
  }
  //if the username already exists, answer 409
  const existing = await User.findOne({ username });
  if(existing){
    return res.status(409).json({message: 'That username is already taken'})
  }
  //otherwise create the user and answer 201
  const user= await User.create({ username, password })
  res.status(201).json({id: user._id, username: user.username })
});

export default router;