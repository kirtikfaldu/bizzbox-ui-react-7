import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { FaStar } from "react-icons/fa";

// images
import user1 from "../assets/images/user1.jpg";
import user2 from "../assets/images/user2.jpg";
import user3 from "../assets/images/user3.jpg";
import user4 from "../assets/images/user4.jpg";

const TestimonialsSection = () => {
  return (
    <section className="testimonial-section py-5">
      <Container>
        <Row className="align-items-start">
          {/* LEFT SIDE CONTENT */}
          <Col lg={4}>
            <h2 className="section-title mb-3">
              What Our <span className="highlight">Client Says</span>
            </h2>
            <p className="text-white mb-3">
              Our clients’ success is our greatest achievement.  
              Here’s what they have to say about their experience with us.
            </p>

            <Button variant="info" className="px-4 py-2">
              Contact Us
            </Button>
          </Col>

          {/* RIGHT SIDE TESTIMONIALS GRID */}
          <Col lg={8}>
            <Row>
              {/* CARD 1 */}
              <Col md={12} className="mb-4">
                <Card className="testimonial-card p-4">
                  <div className="stars mb-3">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-warning" />
                    ))}
                  </div>

                  <p className="testimonial-text">
                    From the first consultation to the final report, the professionalism
                    was impressive. They addressed all our concerns and delivered
                    actionable insights.
                  </p>

                  <div className="d-flex align-items-center mt-3">
                    <img src={user1} alt="user" className="review-img" />
                    <div className="ms-3">
                      <h6 className="mb-0">Annabel Rohan</h6>
                      <small className="text-muted">Founder of BrightFuture</small>
                    </div>
                  </div>
                </Card>
              </Col>

              {/* CARD 2 */}
              <Col md={12} className="mb-4">
                <Card className="testimonial-card p-4">
                  <div className="stars mb-3">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-warning" />
                    ))}
                  </div>

                  <p className="testimonial-text">
                    Their expert insights and tailored solutions helped us streamline
                    operations and achieve significant growth.
                  </p>

                  <div className="d-flex align-items-center mt-3">
                    <img src={user2} alt="user" className="review-img" />
                    <div className="ms-3">
                      <h6 className="mb-0">Sanjuanita Ordonez</h6>
                      <small className="text-muted">CEO of Creative Design Studio</small>
                    </div>
                  </div>
                </Card>
              </Col>

              {/* CARD 3 */}
              <Col md={12} className="mb-4">
                <Card className="testimonial-card p-4">
                  <div className="stars mb-3">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-warning" />
                    ))}
                  </div>

                  <p className="testimonial-text">
                    This firm provided exceptional guidance during a critical growth
                    phase for us. Their team worked tirelessly to recommend strategies.
                  </p>

                  <div className="d-flex align-items-center mt-3">
                    <img src={user3} alt="user" className="review-img" />
                    <div className="ms-3">
                      <h6 className="mb-0">Rachel Foose</h6>
                      <small className="text-muted">Co-Founder of Visionary HR</small>
                    </div>
                  </div>
                </Card>
              </Col>

              {/* CARD 4 */}
              <Col md={12}>
                <Card className="testimonial-card p-4">
                  <div className="stars mb-3">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-warning" />
                    ))}
                  </div>

                  <p className="testimonial-text">
                    Working with this consulting group was a fantastic decision.
                    Their tailored recommendations improved our operational efficiency.
                  </p>

                  <div className="d-flex align-items-center mt-3">
                    <img src={user4} alt="user" className="review-img" />
                    <div className="ms-3">
                      <h6 className="mb-0">Freida Varnes</h6>
                      <small className="text-muted">Founder of Urban Ventures</small>
                    </div>
                  </div>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default TestimonialsSection;
