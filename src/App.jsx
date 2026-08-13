import { Routes, Route } from "react-router-dom";
import Navbar from "./projeto final/Navbar.jsx"
import PaginaInicial from "./projeto final/PaginaInicial.jsx";
import Feminino from "./projeto final/Feminino.jsx";
import Masculino from "./projeto final/Masculino.jsx";
import Infantil from "./projeto final/Infantil.jsx";
import "./projeto final/App.css";


function App() {

    return(
        <div> 
            <Navbar />
            <Routes>
                <Route path="/" element={<PaginaInicial />} />
                <Route path="/feminino" element={<Feminino />} />               
                <Route path="/masculino" element={<Masculino />} />   
                <Route path="/infantil" element={<Infantil />} />  
            </Routes>
        </div>
    );
}
export default App;