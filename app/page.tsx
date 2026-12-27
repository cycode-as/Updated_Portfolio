import SmoothScroll    from "@/components/SmoothScroll";
import CircleNav       from "@/components/ui/CircleNav";
import Nav             from "@/components/sections/Nav";
import Hero            from "@/components/sections/Hero";
import Marquee         from "@/components/sections/Marquee";
import Work            from "@/components/sections/Work";
import Recognition     from "@/components/sections/Recognition";
import Capabilities    from "@/components/sections/Capabilities";
import About           from "@/components/sections/About";
import Certifications  from "@/components/sections/Certifications";
import Divider         from "@/components/sections/Divider";
import Contact         from "@/components/sections/Contact";
import Footer          from "@/components/sections/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Nav />
      <CircleNav />
      <main>
        {/* 00 — Hero */}
        <Hero />

        {/* Tech ticker */}
        <Marquee />

        {/* 01 — Selected Projects */}
        <Work />

        {/* 02 — Recognition & Awards */}
        <Recognition />

        {/* 03 — Areas of focus */}
        <Capabilities />

        {/* 04 — Profile / Skills + Research + Leadership + Education */}
        <About />

        {/* 05 — Certifications & Publications */}
        <Certifications />

        {/* Pull quote */}
        <Divider
          variant="statement"
          label="I enjoy understanding how systems are built, how they communicate, and where they fail."
        />

        {/* 06 — Contact */}
        <Divider label="Contact" value="Indore, India" />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
