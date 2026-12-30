
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';

function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();

  return (
    <section className="products-section">

      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
          <h2>Your <em>Wishlist.</em></h2>
        </div>

        <p>{wishlist.length} saved items</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist">
          <div className="empty-heart">♡</div>

          <h3>Your wishlist is waiting.</h3>

          <p>
            Save your favourite pieces here and find them whenever
            you need them.
          </p>

          <Link to="/shop" className="primary-button">
            EXPLORE COLLECTION ↗
          </Link>
        </div>
      ) : (

        <div className="product-grid">

          {wishlist.map((product) => (
            <article className="product-card" key={product.id}>

              <div className="product-image">
                <img src={product.image} alt={product.name} />

                <button
                  className="wishlist-button"
                  aria-label="Remove from wishlist"
                  onClick={() => toggleWishlist(product)}
                >
                  ♥
                </button>
              </div>

              <p className="product-category">
                {product.category}
              </p>

              <h3>{product.name}</h3>

              <div className="product-price">
                <strong>
                  ₹{product.price.toLocaleString('en-IN')}
                </strong>

                <del>
                  ₹{product.oldPrice.toLocaleString('en-IN')}
                </del>
              </div>

            </article>
          ))}

        </div>
      )}

    </section>
  );
}

export default Wishlist;
