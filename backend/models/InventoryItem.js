import mongoose from 'mongoose';

//describes what an inventory item document looks like
const inventoryItemSchema = new mongoose.Schema({
  // fields of the model
  name: {
    type: String,
    required: true
  }, 
  pet: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Pet', 
    required: true
  }  //only one (pet) to many (items)

});

export default mongoose.model('InventoryItem', inventoryItemSchema);