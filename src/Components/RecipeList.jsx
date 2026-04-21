function RecipeList(props){

    const ingredientsList = props.ingred.map(lists => (
        <li key={lists}>{lists}</li>
    ))

    return(
        <div className="recipe-list">
            <section>
                <h3>Ingredients on hand:</h3>

                <ul className="ingred-list">
                    {ingredientsList}
                </ul>

                {props.ingred.length > 3 && <div className="footer">
                    <div className="footer-text">
                        <h5>Ready for recipe?</h5>
                        <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <div className="footer-button">
                        <button onClick={props.viewRecipe}>Get a recipe</button>
                    </div>
                </div>}
            </section>
        </div>
    )
}

export default RecipeList