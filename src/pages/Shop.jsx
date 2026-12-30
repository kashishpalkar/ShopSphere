
import { useState } from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'The Everyday Blazer',
    category: 'WOMENSWEAR',
    price: 2499,
    oldPrice: 3299,
    badge: 'BESTSELLER',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700'
  },
  {
    id: 2,
    name: 'Minimal Leather Bag',
    category: 'ACCESSORIES',
    price: 1899,
    oldPrice: 2499,
    badge: 'NEW ARRIVAL',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700'
  },
  {
    id: 3,
    name: 'Classic Linen Shirt',
    category: 'MENSWEAR',
    price: 1599,
    oldPrice: 1999,
    badge: '',
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=700'
  },
  {
    id: 4,
    name: 'Signature Sunglasses',
    category: 'ACCESSORIES',
    price: 1299,
    oldPrice: 1799,
    badge: 'TRENDING',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700'
  }
];

function Shop() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');

  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToCart } = useCart();

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'ALL' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const categories = [
    'ALL',
    'WOMENSWEAR',
    'MENSWEAR',
    'ACCESSORIES'
  ];

  return (
    <section className="products-section">

      <div className="section-heading">
        <div>
          <p className="eyebrow">THE COMPLETE COLLECTION</p>
          <h2>Discover your <em>style.</em></h2>
        </div>
      </div>

      <div className="shop-search">
        <input
          type="text"
          placeholder="Search products or categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span>⌕</span>
      </div>

      <div className="category-filters">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? 'active-filter' : ''}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="search-results">
        {filteredProducts.length} products found
      </p>

      <div className="product-grid">

        {filteredProducts.map((product) => (
          <article className="product-card" key={product.id}>

<div className="product-image">

  <Link to={`/product/${product.id}`}>
    <img src={product.image} alt={product.name} />

    {product.badge && (
      <span className="product-badge">
        {product.badge}
      </span>
    )}
  </Link>

  <button
    className="wishlist-button"
    aria-label="Toggle wishlist"
    onClick={() => toggleWishlist(product)}
  >
    {isWishlisted(product.id) ? '♥' : '♡'}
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

            <button
              className="add-cart-button"
              onClick={() => addToCart(product)}
            >
              ADD TO BAG +
            </button>

          </article>
        ))}

      </div>

      {filteredProducts.length === 0 && (
        <p className="no-products">
          No products found. Try another search.
        </p>
      )}

    </section>
  );
}

export default Shop;
