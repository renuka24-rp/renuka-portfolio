import AuroraBackground from "./AuroraBackground";
import HeroParticles from "./HeroParticles";
import MouseSpotlight from "./MouseSpotlight";
import ScrollIndicator from "./ScrollIndicator";

import HeroContent from "./HeroContent";
import HeroProfile from "./HeroProfile";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-slate-950 text-white"
    >
      {/* Background */}
      <AuroraBackground />
      <HeroParticles />
      <MouseSpotlight />

      {/* Main Content */}
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20">
        <div className="grid w-full items-center gap-16 lg:grid-cols-2">
          <HeroContent />
          <HeroProfile />
        </div>
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </section>
  );
}

export default Hero;