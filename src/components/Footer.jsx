import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="newsletter-content">
          <h2>Subscribe to our newsletter</h2>
          <p>To make your stay special and even more memorable</p>
          <button className="subscribe-btn">Subscribe Now</button>
        </div>
      </section>

      {/* Footer Columns */}
      <div className="footer-container">
        <div className="footer-column">
          <h3>Company</h3>
          <ul>
            <li><a href="/home">Home</a></li>
            <li><a href="/studio">Studio</a></li>
            <li><a href="/service">Service</a></li>
            <li><a href="/blog">Blog</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Terms & Policies</h3>
          <ul>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms & Conditions</a></li>
            <li><button className="link-btn">Explore</button></li>
            <li><button className="link-btn">Accessibility</button></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Follow Us</h3>
          <ul>
            <li><a href="https://instagram.com">Instagram</a></li>
            <li><a href="https://linkedin.com">LinkedIn</a></li>
            <li><a href="https://youtube.com">YouTube</a></li>
            <li><a href="https://twitter.com">Twitter</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <p>1498w Fluton ste, STE 2D<br />Chicago, IL 63867</p>
          <p>(123) 456789000</p>
          <p><a href="mailto:info@elementum.com">info@elementum.com</a></p>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="footer-bottom">
        <p>©2023 Elementum. All rights reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
