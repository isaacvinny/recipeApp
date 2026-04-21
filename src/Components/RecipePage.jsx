import React from "react"
import Header from "./Header"
import RecipeList from "./RecipeList"
import GetRecipe from "./GetRecipe"

function RecipePage(){

    const [ingred, setIngred] = React.useState([])

    function formHandler(formData){
        const newIngred = formData.get("ingredient-box").trim()
        if (!newIngred) return
        setIngred(prevIngred => [...prevIngred, newIngred])
    }

    const [showRecipe, setShowRecipe] = React.useState(false)

    function viewRecipe(){
        setShowRecipe(prevShowRecipe => !prevShowRecipe)
    }

    return(
        <>
            <Header />
            <section className="recipepage">
                <div className="recipepage-container">
                    <form action={formHandler}>
                        <input type="text" name="ingredient-box" id="ingredient-box" placeholder="e.g Tomatoes" />
                        <button id="ingredient-btn">Add ingredient</button>
                    </form>

                    <RecipeList ingred={ingred} viewRecipe={viewRecipe} />

                    {showRecipe && <GetRecipe />}
                </div>
            </section>
        </>
    )
}

export default RecipePage