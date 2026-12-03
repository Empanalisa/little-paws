import mongoose from 'mongoose';

//describes what a user document looks like
const userSchema = new mongoose.Schema({
  // fields of the model
  username: {type: String, required: true, unique:true}, //no repetition and required
  password: {type: String, required: true} //password required too

});

export default mongoose.model('User', userSchema); // Mongoose stores the data in a collection named users automatically