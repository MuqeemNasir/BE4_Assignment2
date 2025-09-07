const mongoose = require('mongoose')

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true,
        required: true,
    },
    author: {
        type: String,
        trim: true,
        required: true,
    },
    difficulty: {
        type: String,
        enum: ["Easy", "Intermediate", "Difficult"],
        required: true,
    },
    prepTime: {
        type: Number,
        required: true,
        min: [0, 'Prep time must be non-negative'],
    },
    cookTime: {
        type: Number,
        required: true,
        min: [0, 'Cook time must be non-negative'],
    },
    ingredients: {
        type: [String],
        required: true,
        validate: {
            validator: arr => arr.length > 0,
            message: 'Ingredients cannot be empty.'
        }

    },
    instructions: {
        type: [String],
        required: true,
        validate: {
            validator: arr => arr.length > 0,
            message: 'Instructions cannot be empty.'
        }

    },
    imageUrl: {
        type: String,
        trim: true,
        required: true,
    }
}, { timestamps: true })

const Recipe = mongoose.model('Recipe', recipeSchema)

module.exports = Recipe