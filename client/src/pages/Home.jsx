import React from "react";
import HeroSection from "../components/homePage/HeroSection";
import HowItWorks from "../components/homePage/HowItWorks";
import SuiteSection from "../components/homePage/SuiteSection";
import UnderstandingStatement from "../components/homePage/UnderstandingStatement";
import LearningExample from "../components/homePage/LearningExample";
import RoadmapDiscovery from "../components/homePage/RoadmapDiscovery";
import CareerSection from "../components/homePage/CareerSection";
import TrustSection from "../components/homePage/TrustSection";
import CtaBanner from "../components/homePage/CtaBanner";
import FAQ from "../components/homePage/FAQ";
import '../components/homePage/homepage.css';
import useLandingChoreography from '../components/homePage/useLandingChoreography';

const Home = () => {
  const choreography = useLandingChoreography();
  return (
    <div ref={choreography} className="home-editorial">
        <HeroSection />
        <UnderstandingStatement />
        <LearningExample />
        <SuiteSection />
        <HowItWorks />
        <RoadmapDiscovery />
        <CareerSection />
        <div className="home-help-section">
          <TrustSection />
          <FAQ />
        </div>
        <CtaBanner />
    </div>
  );
};

export default Home;
