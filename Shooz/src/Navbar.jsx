import React, { useState } from 'react';
import './Navbar.css';
import athleticImg from './assets/athletic_footwear.png';
import bootsImg from './assets/boots.png';
import hikingImg from './assets/hiking_boots.png';

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="navbar-container">
      {/* Search Overlay */}
      <div className={`search-overlay ${isSearchOpen ? 'open' : ''}`}>
        <div className="search-content">
          <button className="close-search" onClick={() => setIsSearchOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <div className="search-input-wrapper">
            <span className="search-label">WHAT ARE YOU LOOKING FOR?</span>
            <div className="input-group">
              <input type="text" placeholder="Search Products..." autoFocus={isSearchOpen} />
              <svg className="search-icon-inner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
          </div>
        </div>
      </div>

      {/* Announcement Bar */}
      <div className="announcement-bar">
        <div className="announcement-text">
          <span>GET 15% OFF your first purchase when you sign up for our newsletter.</span>
          <span className="dismiss">Dismiss</span>
        </div>
        <div className="announcement-text">
          <span>Enjoy 20% off your entire order with code FRESH20.</span>
          <span className="dismiss">Dismiss</span>
        </div>
      </div>

      {/* Utility Bar */}
      <div className="utility-bar">
        <div className="utility-left">
          One Day Delivery Available
        </div>
        <div className="utility-right">
          <div className="auth-links">Login / Register</div>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="main-navbar">
        <a href="/" className="nav-logo">
            <img 
              src="//qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=280" 
              alt="Qx Shooz" 
              srcSet="//qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=50 50w, //qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=100 100w, //qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=150 150w, //qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=200 200w, //qx-shooz.myshopify.com/cdn/shop/files/logo.png?v=1731409697&width=250 250w"
              width="149" 
              height="25" 
              className="logo-img"
            />
        </a>

        <div className="nav-links">
          <div className="nav-item">
            <a href="#" className="nav-link active">Home</a>
          </div>
          
          <div className="nav-item has-mega">
            <a href="#" className="nav-link">Shop <ChevronDown /></a>
            
            <div className="mega-menu">
              <div className="mega-content shop-mega">
                <div className="mega-column">
                  <h3>Layout</h3>
                  <ul>
                    <li>1. Filter Sidebar</li>
                    <li>2. Filter Top</li>
                    <li>3. Filter Drawer</li>
                    <li>4. Without Filter</li>
                    <li>5. Collection - 2 columns</li>
                    <li>6. Collection - 3 columns</li>
                    <li>7. Collection - 4 columns</li>
                  </ul>
                </div>
                
                <div className="mega-column">
                  <h3>Features</h3>
                  <ul>
                    <li>Banner Image</li>
                    <li>Banner No Image</li>
                    <li>Banner Split</li>
                    <li>Collection list</li>
                    <li>Sub Collection</li>
                    <li>Pagination</li>
                    <li>Infinity</li>
                    <li>Load More</li>
                  </ul>
                </div>
                
                <div className="mega-column">
                  <h3>Hover Style</h3>
                  <ul>
                    <li>Hover Style 1</li>
                    <li>Hover Style 2</li>
                    <li>Hover Style 3</li>
                    <li>Hover Style 4</li>
                    <li>Hover Style 5</li>
                    <li>Hover Style 6</li>
                    <li>Hover Style 7</li>
                    <li>Hover Style 8</li>
                  </ul>
                </div>
                
                <div className="mega-image-card hover-swap">
                  <div className="image-container">
                    <img src={athleticImg} alt="Athletic Footwear" className="primary" />
                    <img src={athleticImg} alt="Athletic Footwear" className="secondary" />
                  </div>
                  <h4>Athletic Footwear</h4>
                  <p>8 products</p>
                </div>
                
                <div className="mega-image-card hover-swap">
                  <div className="image-container">
                    <img src={bootsImg} alt="Boots for Every Occasion" className="primary" />
                    <img src={bootsImg} alt="Boots for Every Occasion" className="secondary" />
                  </div>
                  <h4>Boots for Every Occasion</h4>
                  <p>8 products</p>
                </div>
              </div>
            </div>
          </div>

          <div className="nav-item has-mega">
            <a href="#" className="nav-link">Product <ChevronDown /></a>
            
            <div className="mega-menu">
              <div className="mega-content product-mega">
                <div className="mega-column">
                  <h3>Product Layouts</h3>
                  <ul>
                    <li>1. Thumbnails - bottom</li>
                    <li>2. Thumbnails - left</li>
                    <li>3. Thumbnails - right</li>
                    <li>4. Without Thumbnails</li>
                    <li>5. List - stacked</li>
                    <li>6. List - grid</li>
                    <li>7. Collage - style 1</li>
                    <li>8. Collage - style 2</li>
                  </ul>
                </div>
                
                <div className="mega-column">
                  <h3>Product Type</h3>
                  <ul>
                    <li>Simple Product</li>
                    <li>Variable Product</li>
                    <li>With Video</li>
                    <li>Sold Out - Coming</li>
                  </ul>
                </div>
                
                <div className="mega-column">
                  <h3>List Featured 1</h3>
                  <ul>
                    <li>Sticky ATC</li>
                    <li>Frequently Bought Together</li>
                    <li>Count Down</li>
                    <li>Cross Selling</li>
                    <li>Upsell Popup</li>
                    <li>Low Stock Alert</li>
                    <li>Pickup Store</li>
                  </ul>
                </div>

                <div className="mega-column">
                  <h3>List Featured 2</h3>
                  <ul>
                    <li>Dropdown Variant</li>
                    <li>Swatch Variant Color</li>
                    <li>Swatch Variant Image</li>
                    <li>Variant Image Square</li>
                    <li>Size Guide</li>
                    <li>Description Accordion</li>
                    <li>Description Tab Center</li>
                  </ul>
                </div>
                
                <div className="mega-image-card product-card hover-swap">
                  <div className="image-container">
                    <img class="scale-in first-image lazyautosizes lazyloaded" src="//qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?crop=center&amp;height=1&amp;v=1731315215&amp;width=1" data-sizes="auto" data-widths="[180, 360, 540, 720]" alt="Waterproof Hiking Boots" loading="lazy" width="919" height="1000" data-srcset="//qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&amp;width=180 180w, //qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&amp;width=360 360w, //qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&amp;width=540 540w, //qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&amp;width=720 720w" sizes="198px" srcset="//qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&amp;width=180 180w, //qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&amp;width=360 360w, //qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&amp;width=540 540w, //qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&amp;width=720 720w"></img>
                    <img src="transition second-image lazyautosizes lazyloaded" src="//qx-shooz.myshopify.com/cdn/shop/files/product-23_8eeee338-7bad-4c2b-b296-6804d886a41a.jpg?crop=center&amp;height=1&amp;v=1731315325&amp;width=1" data-widths="[180, 360, 540, 720]" data-sizes="auto" alt="Waterproof Hiking Boots" loading="lazy" width="919" height="1000" data-srcset="//qx-shooz.myshopify.com/cdn/shop/files/product-23_8eeee338-7bad-4c2b-b296-6804d886a41a.jpg?v=1731315325&amp;width=180 180w, //qx-shooz.myshopify.com/cdn/shop/files/product-23_8eeee338-7bad-4c2b-b296-6804d886a41a.jpg?v=1731315325&amp;width=360 360w, //qx-shooz.myshopify.com/cdn/shop/files/product-23_8eeee338-7bad-4c2b-b296-6804d886a41a.jpg?v=1731315325&amp;width=540 540w, //qx-shooz.myshopify.com/cdn/shop/files/product-23_8eeee338-7bad-4c2b-b296-6804d886a41a.jpg?v=1731315325&amp;width=720 720w" sizes="198px" srcset="//qx-shooz.myshopify.com/cdn/shop/files/product-23_8eeee338-7bad-4c2b-b296-6804d886a41a.jpg?v=1731315325&amp;width=180 180w, //qx-shooz.myshopify.com/cdn/shop/files/product-23_8eeee338-7bad-4c2b-b296-6804d886a41a.jpg?v=1731315325&amp;width=360 360w, //qx-shooz.myshopify.com/cdn/shop/files/product-23_8eeee338-7bad-4c2b-b296-6804d886a41a.jpg?v=1731315325&amp;width=540 540w, //qx-shooz.myshopify.com/cdn/shop/files/product-23_8eeee338-7bad-4c2b-b296-6804d886a41a.jpg?v=1731315325&amp;width=720 720w" alt="Waterproof Hiking Boots" className="secondary" />
                  </div>
                  <div className="product-info">
                    <span className="price">$25.00</span>
                    <h4>Waterproof Hiking Boots</h4>
                    <p className="brand">TrailGear</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="nav-item has-mega">
            <a href="#" className="nav-link">Blog <ChevronDown /></a>
            
            <div className="mega-menu">
              <div className="mega-content blog-mega">
                <div className="mega-column">
                  <h3>List Layout</h3>
                  <ul>
                    <li>List Left Sidebar</li>
                    <li>List Right Sidebar</li>
                    <li>List Item Basic</li>
                    <li>List Item Overlay</li>
                    <li>List Item Box</li>
                    <li>List Item Classic</li>
                    <li>List Item Classic Box</li>
                  </ul>
                </div>
                
                <div className="mega-column">
                  <h3>Grid Layout</h3>
                  <ul>
                    <li>Grid Left Sidebar</li>
                    <li>Grid Right Sidebar</li>
                    <li>Grid Item Basic</li>
                    <li>Grid Item Overlay</li>
                    <li>Grid Item Box</li>
                    <li>Grid Item Classic</li>
                  </ul>
                </div>
                
                <div className="mega-column">
                  <h3>Article</h3>
                  <ul>
                    <li>Title in image</li>
                    <li>Title after image</li>
                    <li>Title before image</li>
                    <li>Left Sidebar</li>
                    <li>Right Sidebar</li>
                    <li>Title Center</li>
                    <li>Article Video</li>
                  </ul>
                </div>
                
                <div className="mega-image-card article-card">
                  <div className="image-container">
                    <img class="image-content__image lazyautosizes lazyloaded" src="//qx-shooz.myshopify.com/cdn/shop/files/filler1.png?crop=center&amp;height=1&amp;v=1731501348&amp;width=1" data-widths="[180, 360, 540, 720, 900, 1080, 1296, 1512, 1728, 1944, 2048]" data-aspectratio="1.4348484848484848" data-sizes="auto" alt="" loading="lazy" width="947" height="660" data-srcset="//qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=180 180w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=360 360w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=540 540w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=720 720w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=900 900w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=1080 1080w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=1296 1296w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=1512 1512w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=1728 1728w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=1944 1944w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=2048 2048w" sizes="312px" srcset="//qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=180 180w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=360 360w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=540 540w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=720 720w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=900 900w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=1080 1080w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=1296 1296w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=1512 1512w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=1728 1728w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=1944 1944w, //qx-shooz.myshopify.com/cdn/shop/files/filler1.png?v=1731501348&amp;width=2048 2048w"></img>
                  </div>
                  <div className="article-info">
                    <h4>Enjoy a 50% Price Slash</h4>
                    <p>Revamp Your Wardrobe at Jaw-Dropping Prices.</p>
                    <a href="#" className="shop-now">SHOP NOW</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="nav-item has-dropdown">
            <a href="#" className="nav-link">Pages <ChevronDown /></a>
            <div className="dropdown-menu">
              <ul>
                <li>About Us 1</li>
                <li>About Us 2</li>
                <li>About Us 3</li>
                <li>Contact</li>
                <li>Faqs</li>
                <li>Lookbook</li>
                <li>sizeguide</li>
                <li>Wishlist</li>
              </ul>
            </div>
          </div>
          
          <div className="nav-item badge-wrapper">
            <a href="#" className="nav-link">Buy Now</a>
            <span className="sale-badge">Sale</span>
          </div>
        </div>

        <div className="nav-actions">
          <div className="action-icon" onClick={() => setIsSearchOpen(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </div>
          <div className="action-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          </div>
          <div className="action-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            <span className="count-badge">0</span>
          </div>
          <div className="action-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            <span className="cart-count">(1)</span>
          </div>
        </div>
      </nav>
    </div>
  );
};

const ChevronDown = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ width: '10px', height: '10px', marginLeft: '4px' }}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

export default Navbar;
