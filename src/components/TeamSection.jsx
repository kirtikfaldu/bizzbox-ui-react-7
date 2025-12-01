import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FiArrowUpRight } from "react-icons/fi";

// Images
import user1 from "../assets/images/user1.jpg";
import user2 from "../assets/images/user2.jpg";
import user3 from "../assets/images/user3.jpg";
import user4 from "../assets/images/user4.jpg";
import user5 from "../assets/images/user5.jpg";
import user6 from "../assets/images/user6.jpg";


const teamData = [
  { img: user1, name: "Cody Fisher", role: "Marketing Manager" },
  { img: user2, name: "Robert Fox", role: "Finance Advisor" },
  { img: user3, name: "Annette Black", role: "Junior Executive" },
  { img: user4, name: "Theresa Webb", role: "Co-Ordinator" },
  { img: user5, name: "Wade Warren", role: "CO-Founder" },
  { img: user6, name: "Wade Warren", role: "CO-Founder" },

];

const TeamSection = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <Row className="g-4">
          {teamData.map((member, index) => (
            <Col md={4} sm={6} key={index}>
              <Card className="border-0 shadow-sm team-card">
                <Card.Img src={member.img} alt={member.name} className="team-img" />
                
                <Card.Body className="d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="fw-bold mb-1">{member.name}</h5>
                    <small className="text-muted">{member.role}</small>
                  </div>

                  <FiArrowUpRight size={20} className="text-dark" />
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default TeamSection;
