import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from '../redux/CartSlice';
import CartItem from './CartItem';
import plantsData from './plantsData';

function ProductList({ onHome }) {
  const [showCart, setShowCart] = useState(false);
  const [addedItems, setAddedItems] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedItems((prev) => ({ ...prev, [plant.name]: true }));
  };

  if (showCart) {
    return (
      <CartItem
        onContinueShopping={() => setShowCart(false)}
        onHome={onHome}
      />
    );
  }

  return (
    <div>
      <nav className="navbar">
        <h2>Paradise Nursery</h2>
        <ul className="navbar-links">
          <li>
            <span onClick={onHome}>Home</span>
          </li>
          <li>
            <span onClick={() => setShowCart(false)}>Plants</span>
          </li>
          <li>
            <span className="cart-icon" onClick={() => setShowCart(true)}>
              🛒 Cart ({totalItems})
            </span>
          </li>
        </ul>
      </nav>

      <div className="product-page">
        {plantsData.map((categoryGroup) => (
          <div key={categoryGroup.category}>
            <h3 className="category-title">{categoryGroup.category}</h3>
            <div className="product-grid">
              {categoryGroup.plants.map((plant) => (
                <div className="product-card" key={plant.name}>
                  <img src={plant.image} alt={plant.name} />
                  <h4>{plant.name}</h4>
                  <p>{plant.cost}</p>
                  <button
                    className="add-to-cart-btn"
                    disabled={!!addedItems[plant.name]}
                    onClick={() => handleAddToCart(plant)}
                  >
                    {addedItems[plant.name] ? 'Added' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
