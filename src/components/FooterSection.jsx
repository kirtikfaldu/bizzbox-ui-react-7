import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import logo from "../assets/images/logo.png"; // your BizBox logo

const Footer = () => {
  return (
    <footer className="biz-footer py-5">
      <Container>

        {/* Logo */}
        <Row className="justify-content-center mb-4">
          <img src={logo} alt="BizBox" className="footer-logo" />
        </Row>

        {/* Navigation Links */}
        <Row className="justify-content-center mb-4">
          <ul className="footer-nav">
            <li>Features</li>
            <li>Services</li>
            <li>About Us</li>
            <li>Our Team</li>
            <li>Blogs</li>
            <li>Plan & Pricing</li>
          </ul>
        </Row>

        {/* Social Icons */}
        <Row className="justify-content-center mb-4">
          <div className="footer-icons">
            <span><FaFacebookF /></span>
            <span><FaLinkedinIn /></span>
            <span><FaWhatsapp /></span>
            <span><FaYoutube /></span>
          </div>
        </Row>

        <hr className="footer-divider" />

        {/* Copyright */}
        <Row className="justify-content-center mt-3">
          <p className="footer-copy">Copyright©2024. All Right reserved</p>
        </Row>

      </Container>
    </footer>
  );
};

export default Footer;
