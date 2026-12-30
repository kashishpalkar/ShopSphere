
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const products = [
  {
    id: 1,
    name: 'The Everyday Blazer',
    category: 'WOMENSWEAR',
    price: 2499,
    oldPrice: 3299,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900',
    description: 'A timeless wardrobe essential designed to bring effortless elegance to your everyday style.'
  },
  {
    id: 2,
    name: 'Minimal Leather Bag',
    category: 'ACCESSORIES',
    price: 1899,
    oldPrice: 2499,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900',
    description: 'A refined everyday accessory with a minimalist design and versatile appeal.'
  },
  {
    id: 3,
    name: 'Classic Linen Shirt',
    category: 'MENSWEAR',
    price: 1599,
    oldPrice: 1999,
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=900',
    description: 'A relaxed classic made for comfortable everyday dressing and timeless style.'
  },
  {
    id: 4,
    name: 'Signature Sunglasses',
    category: 'ACCESSORIES',
    price: 1299,
    oldPrice: 1799,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900',
    description: 'Complete your look with these effortlessly stylish everyday sunglasses.'
  }
];

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <section className="brand-section">
        <h2>Product not found.</h2>
        <Link to="/shop">BACK TO SHOP ↗</Link>
      </section>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    alert('Product added to your bag!');
  };

  return (
    <section className="product-details-section">

      <div className="product-details-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-details-info">

        <p className="eyebrow">{product.category}</p>

        <h1>{product.name}</h1>

        <div className="product-price">
          <strong>
            ₹{product.price.toLocaleString('en-IN')}
          </strong>
          <del>
            ₹{product.oldPrice.toLocaleString('en-IN')}
          </del>
        </div>

        <p className="details-description">
          {product.description}
        </p>

        <div className="details-quantity">
          <span>QUANTITY</span>

          <div>
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              onClick={() => setQuantity((q) => q + 1)}
            >
              +
            </button>
          </div>
        </div>

        <button
          className="checkout-button"
          onClick={handleAddToCart}
        >
          ADD TO BAG — ₹{(product.price * quantity).toLocaleString('en-IN')}
        </button>
        <button
  className="wishlist-details-button"
  onClick={() => toggleWishlist(product)}
>
  {isWishlisted(product.id)
    ? '♥ REMOVE FROM WISHLIST'
    : '♡ ADD TO WISHLIST'}
</button>

        <Link to="/shop" className="continue-shopping">
          ← BACK TO COLLECTION
        </Link>

      </div>

    </section>
  );
}

export default ProductDetails;
