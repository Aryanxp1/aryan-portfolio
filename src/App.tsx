import { SmoothScroll } from './components/SmoothScroll';
import { SoundEngine } from './components/SoundEngine';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutExperienceSection } from './components/AboutExperienceSection';
import { StackWaveSection } from './components/StackWaveSection';
import { BoundarySection } from './components/BoundarySection';
import { SystemsJourneySection } from './components/SystemsJourneySection';
import { CapabilitiesBentoSection } from './components/CapabilitiesBentoSection';
import { ScaleOdometerSection } from './components/ScaleOdometerSection';
import { PixelCtaAndFaq } from './components/PixelCtaAndFaq';
import { SkylineFooter } from './components/SkylineFooter';
import { CommandPalette } from './components/CommandPalette';
import { ProjectDrawer } from './components/ProjectDrawer';

export function App() {
  return (
    <>
      <SmoothScroll />
      <SoundEngine />
      <Navbar />
      <main>
        <HeroSection />
        <AboutExperienceSection />
        <StackWaveSection />
        <BoundarySection />
        <SystemsJourneySection />
        <CapabilitiesBentoSection />
        <ScaleOdometerSection />
        <PixelCtaAndFaq />
      </main>
      <SkylineFooter />
      <CommandPalette />
      <ProjectDrawer />
    </>
  );
}

export default App;
