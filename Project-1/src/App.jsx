import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./components/About";
import Home from "./components/Home";
import Contract from "./components/Contract";

function App(){
  return (
    <>
    
    <BrowserRouter>
    
    <Routes>

    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/contract" element={<Contract/>}/>
    
    </Routes>
    
    </BrowserRouter>

    </>
  );
}

export default App;