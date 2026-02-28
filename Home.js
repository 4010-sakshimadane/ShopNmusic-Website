import AIChat from "./AIChat";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Array of background images
  const backgroundImages = [
    "https://images.unsplash.com/photo-1504674900840-0c6688169a1d?w=1200&h=600&fit=crop",
    "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&h=600&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=600&fit=crop",
    "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=600&fit=crop",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&h=600&fit=crop"
  ];

  // Category boxes data with multiple product images
  const categories = [
    {
      id: 1,
      name: "Mens Clothing",
      image: "https://images.unsplash.com/photo-1516217343722-142e14e96600?w=400&h=400&fit=crop",
      link: "/products?category=mens",
      products: [
        "https://images.unsplash.com/photo-1490685268417-0059ec09a7d7?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1552726881-721267986c17?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=150&h=150&fit=crop"
      ]
    },
    {
      id: 2,
      name: "Womens Clothing",
      image: "https://images.unsplash.com/photo-1595777707802-221b37b3b349?w=400&h=400&fit=crop",
      link: "/products?category=womens",
      products: [
        "https://images.unsplash.com/photo-1595777707802-221b37b3b349?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1567049677904-5dbb69a1b1ce?w=150&h=150&fit=crop"
      ]
    },
    {
      id: 3,
      name: "Casual Wear",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      link: "/products?category=casual",
      products: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1516762714147-2c248d3015f3?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1505630046585-1a7f67be0b32?w=150&h=150&fit=crop"
      ]
    }
  ];

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const backgroundStyle = {
    backgroundImage: `url('${backgroundImages[currentImageIndex]}')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    transition: "background-image 1s ease-in-out"
  };

  return (
    <>
      <div className="home" style={backgroundStyle}>
        <div className="home-overlay">
          <h1>Welcome to ShopNFood</h1>
          <p>Order products & food in one place</p>
          <Link to="/products"><button className="shop-btn">Shop Now</button></Link>
        </div>
      </div>

      {/* Category Boxes Section */}
      <div className="categories-section">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <Link key={category.id} to={category.link} className="category-box">
              <div
                className="category-image"
                style={{
                  backgroundImage: `url('${category.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              ></div>
              <div className="category-name">{category.name}</div>
            </Link>
          ))}
        </div>
      </div>

      <AIChat />
    </>
  );
}

export default Home;
