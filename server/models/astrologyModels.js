import mongoose from "mongoose";

const zodiacSignSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    symbol: {
        type: String,
        required: true
    },
    element: {
        type: String,
        required: true
    },
    traits: [{
        type: [String],
        required: true
    }],
    description: {
        type: String,
        required: true
    }
});

export default mongoose.model('ZodiacSign', zodiacSignSchema);
