
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import "./index.css";
import "./App.css";
import Home from "./home";
import Collection from "./collection";
import Shop from "./shop";
import OurStory from "./ourstory";
import Craft from "./craft";
import Buyers from "./buyers";
import Contact from "./contact";

import "./index.css";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/ourstory" element={<OurStory />} />
        <Route path="/craft" element={<Craft />} />
        <Route path="/buyers" element={<Buyers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
