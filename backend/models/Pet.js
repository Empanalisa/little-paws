import mongoose from 'mongoose';

//describes what a pet document looks like
const petSchema = new mongoose.Schema({
  // fields of the model
  name: {type: String, required: true}, 
  owner: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true}  //only one owner. one (user) to many (pets)

});

export default mongoose.model('Pet', petSchema);