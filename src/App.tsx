import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router";

import LoginPage from "./pages/auth/login.page";
import RegisterPage from "./pages/auth/register.page";


function App() {
  return (
    
    <Router>
      <Routes>
 
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
         <Route path="/product/:id?" element={<div>Dynamic page</div>} />
      </Routes>
    </Router>
  
  );
}

export default App;
