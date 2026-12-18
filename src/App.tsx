import { AnatomyInfographicSection } from './components/AnatomyInfographicSection';
import { CraftProcessSection } from './components/CraftProcessSection';
import { CulExExhibitionSection } from './components/CulExExhibitionSection';
import { FlavorAndHousesSection } from './components/FlavorAndHousesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { OriginsTimelineSection } from './components/OriginsTimelineSection';
import { TopBar } from './components/TopBar';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <TopBar />
      <main className="flex-1">
        <HeroSection />
        <OriginsTimelineSection />
        <AnatomyInfographicSection />
        <CraftProcessSection />
        <FlavorAndHousesSection />
        <CulExExhibitionSection />
      </main>
      <Footer />
    </div>
  );
}
