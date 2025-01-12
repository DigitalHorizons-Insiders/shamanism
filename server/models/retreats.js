// models/Retreat.js
import mongoose from 'mongoose';

const retreatSchema = new mongoose.Schema({
  imgUrl: {
    type: String,
    required: true
  },
  topPara: {
    type: [String],
    required: true
  },
  inn: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  website: {
    type: String,
    required: true
  },
  number: {
    type: String,
    required: true
  },
  bottomPara: {
    type: [String],
    required: true
  },
  createdForMonth: {
    type: String,
    required: true,
    enum: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 
           'August', 'September', 'October', 'November', 'December']
  },
  createdForYear: {
    type: Number,
    required: true
  }
}, { timestamps: true });

export const Retreat = mongoose.model('Retreat', retreatSchema);