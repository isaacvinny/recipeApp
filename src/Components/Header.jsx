import chefIcon from "../assets/images/chef-icon.png"
import { Link } from "react-router-dom"
function Header(){
    return(
        <>
            <nav>
                <img src={chefIcon} alt="chef icon" /><Link className="navbar" to="/"><h2>Vinnys' recipe</h2></Link>
            </nav>
        </>
    )
}

export default Header