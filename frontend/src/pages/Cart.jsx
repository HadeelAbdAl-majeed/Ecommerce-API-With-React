import { useSelector, useDispatch } from 'react-redux';
import { money } from '../context/ShopContext';

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from '../redux/cartSlice';

import {
  selectCartItems,
  selectCartTotalQuantity,
  selectCartTotalPrice,
} from '../redux/cartSelectors';

export default function Cart() {

  const items = useSelector(selectCartItems);

  const totalQuantity = useSelector(selectCartTotalQuantity);

  const totalPrice = useSelector(selectCartTotalPrice);

  const dispatch = useDispatch();

  return (
    <div className="cart-page">

      <header>
        <h1>Shopping Cart</h1>

        <button
          className="danger"
          disabled={items.length === 0}
          onClick={() => dispatch(clearCart())}
        >
          Clear Cart
        </button>
      </header>

      <div className="cart-summary">

        <div>
          <span>Different Products</span>
          <h2>{items.length}</h2>
        </div>

        <div>
          <span>Total Quantity</span>
          <h2>{totalQuantity}</h2>
        </div>

        <div>
          <span>Total Price</span>
          <h2>{money(totalPrice)}</h2>
        </div>

      </div>

      {items.length === 0 ? (

        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Add products to your shopping cart.</p>
        </div>

      ) : (

        <div className="grid">

          {items.map((item) => (

            <article className="cart-item" key={item.id}>

              <div className="thumb">
                {item.image_url
                  ? <img src={item.image_url} alt={item.name} />
                  : item.name[0]}
              </div>

              <h3>{item.name}</h3>

              <p>Unit Price: {money(item.price)}</p>

              <p>Available Stock: {item.stock}</p>

              <div className="cart-quantity">

                <button
                  disabled={item.quantity <= 1}
                  onClick={() =>
                    dispatch(decreaseQuantity(item.id))
                  }
                >
                  -
                </button>

                <strong>{item.quantity}</strong>

                <button
                  disabled={item.quantity >= Number(item.stock)}
                  onClick={() =>
                    dispatch(increaseQuantity(item.id))
                  }
                >
                  +
                </button>

              </div>

              <div className="cart-subtotal">
                Subtotal: {money(item.price * item.quantity)}
              </div>

              <button
                className="danger"
                onClick={() =>
                  dispatch(removeFromCart(item.id))
                }
              >
                Remove
              </button>

            </article>

          ))}

        </div>

      )}

    </div>
  );
}