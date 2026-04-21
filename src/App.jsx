import { BrowserRouter, Routes, Route } from "react-router-dom";
import FrontPage from "./Components/FrontPage";
import RecipePage from "./Components/RecipePage";

function App(){

    return(
        <>
            <BrowserRouter>
            <Routes>
                <Route path="/" element={<FrontPage />}/>
                <Route path="/RecipePage" element={<RecipePage  />}/>
            </Routes>
            </BrowserRouter>
        </>
    )
}

export default App