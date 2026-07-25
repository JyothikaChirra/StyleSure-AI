import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Upload from "./pages/Upload";
import Result from "./pages/Result";
import Analyzing from "./pages/Analyzing";
import TryOn from "./pages/TryOn";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/upload" element={<Upload />} />
<Route path="/analyzing" element={<Analyzing />} />
        <Route path="/result" element={<Result />} />
        <Route
   path="/tryon"
   element={<TryOn/>}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;