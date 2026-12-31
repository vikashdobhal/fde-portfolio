import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Route } from "@/components/Route";
import { Toolkit } from "@/components/Toolkit";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        <Hero />
        <Route />
        <Work />
        <Toolkit />
      </main>
      <Contact />
    </>
  );
}
