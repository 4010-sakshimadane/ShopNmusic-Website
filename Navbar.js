import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo Section */}
        <Link to="/" className="navbar-logo">
          <span className="logo-text">ShopNFood</span>
          <span className="logo-domain">.in</span>
        </Link>

        {/* Location Section (Mock) */}
        <div className="nav-location">
          <div className="nav-line-1">Deliver to</div>
          <div className="nav-line-2">India</div>
        </div>

        {/* Search Bar */}
        <div className="search-bar">
          <select className="search-select">
            <option>All</option>
            <option>Products</option>
            <option>Food</option>
          </select>
          <input type="text" placeholder="Search ShopNFood" />
          <button className="search-btn">
            🔍
          </button>
        </div>

        {/* Navigation Links */}
        <div className="nav-menu">
            <Link to="/login" className="nav-item">
              <div className="nav-line-1">Hello, Sign in</div>
              <div className="nav-line-2">Account & Lists</div>
            </Link>

            <Link to="/orders" className="nav-item">
              <div className="nav-line-1">Returns</div>
              <div className="nav-line-2">& Orders</div>
            </Link>
            
            <Link to="/ai-chat" className="nav-item">
              <div className="nav-line-1">Ask</div>
              <div className="nav-line-2">AI Assistant</div>
            </Link>

            <Link to="/cart" className="nav-item cart-item">
              <div className="cart-icon">🛒</div>
              <div className="nav-line-2">Cart</div>
            </Link>
        </div>
      </div>
      
      {/* Secondary Navbar */}
      <div className="navbar-bottom">
        <ul>
          <li><Link to="/products">All Products</Link></li>
          <li><Link to="/restaurants">Restaurants</Link></li>
          <li><Link to="/today-deals">Today's Deals</Link></li>
          <li><Link to="/customer-service">Customer Service</Link></li>
          <li><Link to="/registry">Registry</Link></li>
          <li><Link to="/gift-cards">Gift Cards</Link></li>
          <li><Link to="/sell">Sell</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
