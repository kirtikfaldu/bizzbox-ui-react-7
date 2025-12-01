import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

const NewsletterSection = () => {
  return (
    <section className="newsletter-section my-5">
      <Container>
        <div className="newsletter-wrapper p-5">
          <Row className="align-items-center">
            
            {/* LEFT SIDE TEXT */}
            <Col lg={7} md={7}>
              <h2 className="newsletter-title">
                We’re Looking for Talented Minds to <br /> Grow With Us
              </h2>
              <p className="newsletter-sub">
                Join our expert team and help shape the future of business consulting.
              </p>
            </Col>

            {/* RIGHT SIDE INPUT */}
            <Col lg={5} md={5} className="text-md-end mt-4 mt-md-0">
              <div className="newsletter-input-wrapper d-flex">
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  className="newsletter-input"
                />
                <Button className="newsletter-btn ms-2">Send</Button>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default NewsletterSection;
