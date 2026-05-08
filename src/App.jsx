import { HashRouter, Routes, Route } from "react-router-dom";
import FrontPage from "./Components/FrontPage";
import RecipePage from "./Components/RecipePage";

function App(){

    return(
        <>
            <HashRouter>
            <Routes>
                <Route path="/" element={<FrontPage />}/>
                <Route path="/RecipePage" element={<RecipePage  />}/>
            </Routes>
            </HashRouter>
        </>
    )
}

export default App