import ArchiveTeaser from "@components/home/ArchiveTeaser";
import Capabilities from "@components/home/Capabilities";
import FeaturedWork from "@components/home/FeaturedWork";
import Hero from "@components/home/Hero";
import Method from "@components/home/Method";
import PathAndNotes from "@components/home/PathAndNotes";
import LogoMarquee from "@components/LogoMarquee";
import { setRequestLocale } from "next-intl/server";

const Home = ({ params }) => {
  setRequestLocale(params.locale);

  return (
    <>
      {/* First screen: hero, then the client logos anchored at its bottom (trust from the start). */}
      <div className="hero-screen">
        <Hero />
        <section className="border-y border-border py-7 md:py-8">
          <LogoMarquee />
        </section>
      </div>
      <FeaturedWork />
      <Capabilities />
      <Method />
      <ArchiveTeaser />
      <PathAndNotes />
    </>
  );
};

export default Home;
