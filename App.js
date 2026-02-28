import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Products from "./Products";
import Restaurants from "./Restaurants";
import AIChat from "./AIChat";
import Login from "./Login";
import Register from "./Register";
import Returns from "./Returns";
import Footer from "./Footer";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="content-wrap">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/ai-chat" element={<AIChat />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/orders" element={<Returns />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
