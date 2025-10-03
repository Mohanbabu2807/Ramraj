import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, decreaseQuantity,} from '../src/store/Cartslice';


const Cart = () => {
  const dispatch = useDispatch();
  const { cartItems, totalPrice } = useSelector(state => state.cart);


  return (
    <div>
      <h2>🛒 Cart</h2>




      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) :
       ( cartItems.map(item => (
          <div key={item.id} style={{ marginBottom: 10 }}>
            <h4>{item.title}</h4>
            <p>Price: ₹{item.price}</p>
            <p>Quantity: {item.quantity}</p>
            <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
            <button onClick={() => dispatch(addToCart(item))}>+</button>
            <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
          </div>
        ))
      )}


      <hr />
      <h3>Total: ₹{totalPrice}</h3>
    </div>
  );
};


export default Cart;
