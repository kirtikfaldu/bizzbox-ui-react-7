import React from "react";
import TeamHeader from "../components/TeamHeader";
import TeamSection from "../components/TeamSection";
import TestimonialsSection from "../components/TestimonialsSection";
import NewsletterSection from "../components/NewsletterSection";
import FooterSection from "../components/FooterSection";

const HomePage = () => {
  return (
    <>
      <TeamHeader />
      <TeamSection />
      <TestimonialsSection />
      <NewsletterSection />
      <FooterSection />
    </>
  );
};

export default HomePage;
