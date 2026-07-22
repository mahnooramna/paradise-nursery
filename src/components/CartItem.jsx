import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../redux/CartSlice';

function CartItem({ onContinueShopping, onHome }) {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const parsePrice = (cost) => parseFloat(cost.replace('$', ''));

  const calculateTotalCost = (item) => {
    return (parsePrice(item.cost) * item.quantity).toFixed(2);
  };

  const calculateTotalAmount = () => {
    return cartItems
      .reduce((total, item) => total + parsePrice(item.cost) * item.quantity, 0)
      .toFixed(2);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleDelete = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    alert('Checkout functionality coming soon!');
  };

  return (
    <div>
      <nav className="navbar">
        <h2>Paradise Nursery</h2>
        <ul className="navbar-links">
          <li>
            <span onClick={onHome}>Home</span>
          </li>
          <li>
            <span onClick={onContinueShopping}>Plants</span>
          </li>
          <li>
            <span className="cart-icon">🛒 Cart ({totalItems})</span>
          </li>
        </ul>
      </nav>

      <div className="cart-page">
        <h2 className="cart-total">
          Total Cart Amount: ${calculateTotalAmount()}
        </h2>

        {cartItems.length === 0 && <p>Your cart is empty.</p>}

        {cartItems.map((item) => (
          <div className="cart-item" key={item.name}>
            <img src={item.image} alt={item.name} />
            <div>
              <h4>{item.name}</h4>
              <p>Unit Price: {item.cost}</p>
              <div className="quantity-controls">
                <button onClick={() => handleDecrement(item)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleIncrement(item)}>+</button>
              </div>
              <p>Total: ${calculateTotalCost(item)}</p>
            </div>
            <button className="delete-btn" onClick={() => handleDelete(item)}>
              Delete
            </button>
          </div>
        ))}

        <div className="cart-actions">
          <button className="continue-shopping-btn" onClick={onContinueShopping}>
            Continue Shopping
          </button>
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
