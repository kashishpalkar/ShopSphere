
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal
  } = useCart();

  return (
    <section className="products-section">

      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR SELECTED PIECES</p>
          <h2>Shopping <em>Bag.</em></h2>
        </div>

        <p>{cart.length} different items</p>
      </div>

      {cart.length === 0 ? (

        <div className="empty-wishlist">
          <div className="empty-heart">♧</div>

          <h3>Your bag is waiting.</h3>

          <p>
            Discover your favourite pieces and add them
            to your shopping bag.
          </p>

          <Link to="/shop" className="primary-button">
            EXPLORE COLLECTION ↗
          </Link>
        </div>

      ) : (

        <div className="cart-layout">

          <div className="cart-items">

            {cart.map((product) => (
              <article className="cart-item" key={product.id}>

                <img
                  src={product.image}
                  alt={product.name}
                />

                <div className="cart-item-details">

                  <p className="product-category">
                    {product.category}
                  </p>

                  <h3>{product.name}</h3>

                  <strong>
                    ₹{product.price.toLocaleString('en-IN')}
                  </strong>

                  <div className="quantity-controls">

                    <button
                      onClick={() => updateQuantity(product.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{product.quantity}</span>

                    <button
                      onClick={() => updateQuantity(product.id, 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-cart-button"
                    onClick={() => removeFromCart(product.id)}
                  >
                    REMOVE
                  </button>

                </div>

                <strong className="cart-item-total">
                  ₹{(product.price * product.quantity).toLocaleString('en-IN')}
                </strong>

              </article>
            ))}

          </div>

          <aside className="cart-summary">

            <p className="eyebrow">ORDER SUMMARY</p>

            <h3>Your total</h3>

            <div className="summary-line">
              <span>Subtotal</span>
              <strong>
                ₹{cartTotal.toLocaleString('en-IN')}
              </strong>
            </div>

            <div className="summary-line">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>
                ₹{cartTotal.toLocaleString('en-IN')}
              </strong>
            </div>

            <button
              className="checkout-button"
              onClick={() => alert('Checkout will be available soon!')}
            >
              PROCEED TO CHECKOUT ↗
            </button>

            <Link to="/shop" className="continue-shopping">
              CONTINUE SHOPPING
            </Link>

          </aside>

        </div>

      )}

    </section>
  );
}

export default Cart;
