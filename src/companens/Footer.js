import React from "react";
import "./Footer.css"; // هنضيف شوية تنسيقات بسيطة

const Footer = () => {
  return (
    <footer className="amazon-footer">
      {/* Back to top */}
      <div className="back-to-top text-center py-2">
        <a href="#" className="text-light text-decoration-none">
          Back to top
        </a>
      </div>

      {/* Links */}
      <div className="footer-links py-4">
        <div className="container">
          <div className="row text-light">
            <div className="col-6 col-md-3 mb-3">
              <h6 className="fw-bold">Get to Know Us</h6>
              <ul className="list-unstyled">
                <li>
                  <a href="#">About On line shoop</a>
                </li>
                <li>
                  <a href="#">Careers</a>
                </li>
                <li>
                  <a href="#"> Science</a>
                </li>
              </ul>
            </div>
            <div className="col-6 col-md-3 mb-3">
              <h6 className="fw-bold">Shop with Us</h6>
              <ul className="list-unstyled">
                <li>
                  <a href="#">Your Account</a>
                </li>
                <li>
                  <a href="#">Your Orders</a>
                </li>
                <li>
                  <a href="#">Your Addresses</a>
                </li>
                <li>
                  <a href="#">Your Lists</a>
                </li>
              </ul>
            </div>
            <div className="col-6 col-md-3 mb-3">
              <h6 className="fw-bold">Make Money with Us</h6>
              <ul className="list-unstyled">
                <li>
                  <a href="#">Protect and build your brand</a>
                </li>
                <li>
                  <a href="#">Advertise Your Products</a>
                </li>
                <li>
                  <a href="#">Sell on </a>
                </li>
                <li>
                  <a href="#">Fulfillment by </a>
                </li>
                <li>
                  <a href="#">Supply to </a>
                </li>
              </ul>
            </div>
            <div className="col-6 col-md-3 mb-3">
              <h6 className="fw-bold">Let Us Help You</h6>
              <ul className="list-unstyled">
                <li>
                  <a href="#">Help</a>
                </li>
                <li>
                  <a href="#">Shipping & Delivery</a>
                </li>
                <li>
                  <a href="#">Returns & Replacements</a>
                </li>
                <li>
                  <a href="#">Recalls and Product Safety Alerts</a>
                </li>
                <li>
                  <a href="#"> App Download</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>


    </footer>
  );
};

export default Footer;
