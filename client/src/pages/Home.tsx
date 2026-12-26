import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ChallengeSection from "@/components/ChallengeSection";
import StatisticsSection from "@/components/StatisticsSection";
import ResponseSection from "@/components/ResponseSection";
import WhatWereBuildingSection from "@/components/WhatWereBuildingSection";
import FounderSection from "@/components/FounderSection";
import PartnerSection from "@/components/PartnerSection";
import ChurchInvitationSection from "@/components/ChurchInvitationSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main id="main-content">
        <HeroSection />
        <ChallengeSection />
        <StatisticsSection />
        <ResponseSection />
        <WhatWereBuildingSection />
        <ChurchInvitationSection />
        <FounderSection />
        <PartnerSection />
      </main>
      <Footer />
    </div>
  );
}
