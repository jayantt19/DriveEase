
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Cars from "./components/Cars";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: Services and Vehicle Comparison */}
        <Cars />

        {/* Section 3: Contact and Enquiry */}
        <Contact />
      </main>
    </>
  );
}

export default App;
