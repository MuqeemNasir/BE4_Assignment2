const express = require('express')
const { initializeDatabase } = require('./db/db.connect')
const Recipe = require('./models/recipe.model')

const app = express()
app.use(express.json())

initializeDatabase()

// 3. Create an API with route "/recipes" to create a new recipe in the recipes database. 
//    Make sure to handle errors properly. Test your API with Postman. Add the following recipe:

app.post("/recipes", async(req, res) => {
    try{
        const newRecipe = new Recipe(req.body)
        const savedRecipe = await newRecipe.save()
        if(savedRecipe){
            res.status(201).json({message: "Recipe added successfully.", savedRecipe: savedRecipe})
        }else{
            res.status(400).json({error: "New Recipe is not added."})
        }
    }catch(error){
        res.status(500).json({error: "Failed to add recipe."})
    }
})

// 6. Create an API to get all the recipes in the database as a response. 
//    Make sure to handle errors properly.

app.get("/recipes", async(req, res) => {
    try{
        const allRecipe = await Recipe.find()
        if(allRecipe.length !== 0){
            res.status(200).json(allRecipe)
        }else{
            res.status(404).json({error: "Recipe not found."})
        }
    }catch(error){
        res.status(500).json({error: "Failed to fetch recipes."})
    }
})

// 7. Create an API to get a recipe's details by its title. 
//    Make sure to handle errors properly.

app.get("/recipes/title/:recipeTitle", async(req, res) => {
    try{
        const recipe = await Recipe.findOne({title: req.params.recipeTitle})
        if(recipe){
            res.status(200).json(recipe)
        }else{
            res.status(404).json({error: "Recipe not found by title."})
        }
    }catch(error){
        res.status(500).json({error: "Failed to fetch recipes by title."})
    }
})

// 8. Create an API to get details of all the recipes by an author.
//    Make sure to handle errors properly.

app.get("/recipes/author/:recipeAuthor", async(req, res) => {
    try{
        const recipe = await Recipe.find({author: req.params.recipeAuthor})
        if(recipe.length !==  0){
            res.status(200).json(recipe)
        }else{
            res.status(404).json({error: "No recipe found."})
        }
    }catch(error){
        res.status(500).json({error: "Failed to fetch recipe by author."})
    }
})

// 9. Create an API to get all the recipes that are of "Easy" difficulty level.

app.get("/recipes/difficulty/:recipeEasy", async(req, res) => {
    try{
        const recipe = await Recipe.find({difficulty: req.params.recipeEasy})
        if(recipe.length !== 0){
            res.status(200).json(recipe)
        }else{
            res.status(404).json({error: "No recipe found."})
        }
    }catch(error){
        res.status(500).json({error: 'Failed to fetch recipe with easy difficulty level.'})
    }
})

// 10. Create an API to update a recipe's difficulty level with the help of its id. Update the difficulty 
//      of "Spaghetti Carbonara" from "Intermediate" to "Easy". Send an error message "Recipe not found" if 
//      the recipe is not found. Make sure to handle errors properly.

async function updateRecipeById(recipeId, dataToUpdate) {
    try{
        const updatedRecipe = await Recipe.findByIdAndUpdate(recipeId, dataToUpdate, {new: true})
        return updatedRecipe
    }catch(error){
        console.log("Error in updating recipe")
    }
}

app.post("/recipes/:recipeId", async(req, res) => {
    try{
        const recipe = await updateRecipeById(req.params.recipeId, req.body)
        if(recipe){
            res.status(200).json({message: "Recipe updated successfully", recipe: recipe})
        }else{
            res.status(404).json({error: "Recipe not found"})
        }
    }catch{
        res.status(500).json({error: 'Failed to update recipe by id.'})
    }
})

// 11. Create an API to update a recipe's prep time and cook time with the help of its title. 
//      Update the details of the recipe "Chicken Tikka Masala". Send an error message "Recipe not found" 
//      if the recipe is not found. Make sure to handle errors properly.

// Updated recipe data: { "prepTime": 40, "cookTime": 45 }

async function updateRecipeByTitle(recipeTitle, dataToUpdate) {
    try{
        const updatedRecipe = await Recipe.findOneAndUpdate({title: recipeTitle}, dataToUpdate, {new: true})
        return updatedRecipe
    }catch(error){
        console.log("Error in updating recipe by title.")
    }
}

app.post("/recipes/title/:recipeTitle", async(req, res) => {
    try{
        const recipe = await updateRecipeByTitle(req.params.recipeTitle, req.body)        
        if(recipe){
            res.status(200).json({message: "Recipe updated successfully.", recipe: recipe})
        }else{
            res.status(404).json({error: "Recipe not found."})
        }
    }catch(error){
        res.status(500).json({error: 'Failed to update recipe by title'})
    }
})

// 12. Create an API to delete a recipe with the help of a recipe id. Send an error message
//  "Recipe not found" if the recipe does not exist. Make sure to handle errors properly.

app.delete("/recipes/:recipeId", async(req, res) => {
    try{
        const recipe = await Recipe.findByIdAndDelete(req.params.recipeId)
        if(recipe){
            res.status(200).json({message: "Recipe deleted successfully."})
        }else{
            res.status(404).json({error: "Recipe not found."})
        }
    }catch(error){
        res.status(500).json({error: "Failed to delete recipe."})
    }
})

const PORT = 3000

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})