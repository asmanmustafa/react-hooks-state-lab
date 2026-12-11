import { useState } from "react";
import ProductList, { sampleProducts } from "./components/ProductList";
import DarkModeToggle from "./components/DarkModeToggle";
import Cart from "./components/Cart";
import "./App.css";

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts =
    selectedCategory === "all"
      ? sampleProducts
      : sampleProducts.filter(
          (product) => product.category === selectedCategory
        );

  function handleAddToCart(product) {
    setCartItems((currentItems) => {
      const alreadyInCart = currentItems.some((item) => item.id === product.id);
      return alreadyInCart ? currentItems : [...currentItems, product];
    });
  }

  return (
    <div className={isDarkMode ? "app dark" : "app light"}>
      <header className="app-header">
        <div>
          <h1>🛒 Shopping App</h1>
          <p>
            Browse the products, filter by category, and add items to your cart.
          </p>
        </div>
        <DarkModeToggle
          isDarkMode={isDarkMode}
          onToggle={() => setIsDarkMode((previous) => !previous)}
        />
      </header>

      <div className="filter-row">
        <label htmlFor="category-filter">Filter by Category:</label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          <option value="all">All</option>
          <option value="Fruits">Fruits</option>
          <option value="Dairy">Dairy</option>
        </select>
      </div>

      <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
      <Cart items={cartItems} />
    </div>
  );
};

export default App;
