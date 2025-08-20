import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Catalog from "./pages/Catalog";
import ProductPage from "./pages/ProductPage";
import ScrollToTop from "./components/ScrollToTop";

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<HomePage />} />

                <Route path="/catalog" element={<Catalog />} />

                <Route path="/product/:id" element={<ProductPage />} />
            </Routes>
        </Router>
    );
}

export default App;
