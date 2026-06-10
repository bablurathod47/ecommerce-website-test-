import React from 'react'
import Navbar from "./components/Navbar";
import SearchBar from "./components/Searchbar";
import HeroSlider from "./components/HeroSlider";
import Categories from "./components/Categories";
import Products from "./components/Products";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />
      <Searchbar />
      <HeroSlider />
      <Categories />
      <Products />
    </div>
  );
}

export default App;