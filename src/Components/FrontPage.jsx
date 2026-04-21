import React from "react"
import { Link } from "react-router-dom";

function FrontPage(){

    const [modal, setModal] = React.useState(false)

    function reverse(){
        setModal(prevModal => !prevModal)
    }

    React.useEffect(() => {
        document.body.style.overflow = modal ? "hidden" : "auto";

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [modal]);
    return(
        <div className="front_page">
            <div className="front-text-container">
                <h1>Vinnys' Food Recipe site</h1>
                <h2>"Good food, Good mood."</h2>
                <button onClick={reverse} className="front-button">Let's go for some recipe</button>
            </div>

            {modal && <div className="modal">
            <div className="modal-main">
                <h2>About</h2>
                <p>This is an AI recipe generator web app, it is an interactive, intelligent tool that creates customized cooking recipes instantly. By inputting available ingredients, dietary restrictions (e.g., vegan, keto), or cuisine preferences, the AI generates tailored recipes, step-by-step instructions, and nutritional information, aiming to reduce food waste and simplify meal planning.</p>
                <div className="btn-group">
                    <button onClick={reverse} className="btn">Back</button>
                    <Link to="/RecipePage" className="btn">Continue</Link>
                </div>
            </div>
            </div>}
        </div>
    )
}

export default FrontPage