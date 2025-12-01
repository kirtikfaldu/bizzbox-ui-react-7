import React from "react";
import { Container, Row, Col, Breadcrumb } from "react-bootstrap";

const TeamHeader = () => {
  return (
    <section className="py-5 mt-5" style={{ background: "#FFFAEE" }}>
      <Container>
        <Row className="align-items-center">
          
          {/* Left Section */}
          <Col md={6}>
            <h1 className="fw-bold mb-3">Meet Our Team</h1>

            <Breadcrumb>
              <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
              <Breadcrumb.Item active>About</Breadcrumb.Item>
            </Breadcrumb>
          </Col>

          {/* Right Section */}
          <Col md={6}>
            <p className="text-muted fs-6">
              Meet our dedicated team of professionals who bring diverse 
              expertise and a passion for excellence to every project. Each 
              member of our team plays a crucial role in shaping our 
              company’s vision and ensuring we exceed expectations.
            </p>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default TeamHeader;
