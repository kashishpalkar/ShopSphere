
import { Link } from 'react-router-dom';

const featuredProducts = [
  {
    id: 1,
    name: 'The Everyday Blazer',
    category: 'WOMENSWEAR',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700'
  },
  {
    id: 2,
    name: 'Minimal Leather Bag',
    category: 'ACCESSORIES',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700'
  },
  {
    id: 3,
    name: 'Classic Linen Shirt',
    category: 'MENSWEAR',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=700'
  }
];

const testimonials = [
  {
    name: 'ANANYA S.',
    review: 'Beautiful quality and timeless designs. Every piece feels special.'
  },
  {
    name: 'RIYA M.',
    review: 'I love the minimal aesthetic. The shopping experience was wonderful.'
  },
  {
    name: 'MEERA K.',
    review: 'Effortless style and beautiful essentials. Definitely worth exploring.'
  }
];

function Home() {
  return (
    <>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">
          <p className="eyebrow">THE NEW SEASON / 2027</p>

          <h1>
            Style is a way to
            <br />
            <em>express yourself.</em>
          </h1>

          <p className="hero-description">
            Discover thoughtfully curated fashion and
            timeless essentials made for everyday living.
          </p>

          <Link to="/shop" className="primary-button">
            EXPLORE COLLECTION ↗
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200"
            alt="ShopSphere fashion collection"
          />
        </div>

      </section>

      {/* FEATURED COLLECTION */}

      <section className="featured-section">

        <div className="featured-heading">
          <div>
            <p className="eyebrow">CURATED FOR YOU</p>
            <h2>
              Featured <em>Collection.</em>
            </h2>
          </div>

          <Link to="/shop" className="view-all-link">
            VIEW ALL PRODUCTS ↗
          </Link>
        </div>

        <div className="featured-grid">

          {featuredProducts.map((product) => (
            <Link
              to={`/product/${product.id}`}
              className="featured-card"
              key={product.id}
            >

              <div className="featured-image">
                <img src={product.image} alt={product.name} />
              </div>

              <p className="product-category">
                {product.category}
              </p>

              <h3>{product.name}</h3>

              <strong>
                ₹{product.price.toLocaleString('en-IN')}
              </strong>

            </Link>
          ))}

        </div>

      </section>

      {/* BRAND STORY */}

      <section className="home-story">

        <p className="eyebrow">LESS, BUT BETTER.</p>

        <h2>
          Everyday essentials.
          <br />
          <em>Exceptional style.</em>
        </h2>

        <p>
          We believe in thoughtful choices, timeless
          designs and pieces that make every day special.
        </p>

        <Link to="/about" className="primary-button">
          DISCOVER OUR STORY ↗
        </Link>

      </section>

      {/* CUSTOMER TESTIMONIALS */}

      <section className="testimonials-section">

        <p className="eyebrow">KIND WORDS</p>

        <h2>
          Loved by our <em>community.</em>
        </h2>

        <div className="testimonials-grid">

          {testimonials.map((item, index) => (
            <article className="testimonial-card" key={index}>

              <div className="review-stars">
                ★★★★★
              </div>

              <p>"{item.review}"</p>

              <h3>{item.name}</h3>

              <span>DEMO TESTIMONIAL</span>

            </article>
          ))}

        </div>

      </section>

    </>
  );
}

export default Home;
