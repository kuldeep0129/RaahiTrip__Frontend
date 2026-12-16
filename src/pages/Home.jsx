import AdventureSection from "../components/AdventureSection";
import DestinationsSection from "../components/DestinationsSection";
import NewsletterBanner from "../components/NewsletterBanner";
import PopularPackages from "../components/PopularPackages";
import SearchBar from "../components/SearchBar";
import TravelInspiration from "../components/TravelInspiration";
import WhyTravelSection from "../components/WhyTravelSection";

const Home = () => {
  return (
    <div className="bg-white pb-10">
      {/* 👇 -mt-20 se SearchBar aur upar (wave ke paas) chala jayega */}
      <div className="relative z-30 -mt-30 sm:-mt-30">
        <SearchBar />
      </div>
      <div>
        <DestinationsSection />
      </div>
      <AdventureSection />
      <PopularPackages />
      <WhyTravelSection />
      <TravelInspiration />
      <NewsletterBanner />
    </div>
  );
};

export default Home;
