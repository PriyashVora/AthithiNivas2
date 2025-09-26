import Hero from "../components/Hero";
import HotelCard from "../components/HotelCard";
import OfferCard from "../components/OfferCard";
import TestimonialCard from "../components/TestimonialCard";
import { testimonials } from "../data/dummyData";

export default function Home() {
  return (
    <div>
      <Hero />

      <section className="container mx-auto my-10 w-full">
        <h2 className="text-2xl font-bold mb-6">Featured Hotels</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          <HotelCard />
        </div>
      </section>

      {/* <section className="container mx-auto my-10">
        <h2 className="text-2xl font-bold mb-6">Exclusive Offers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map(o => <OfferCard key={o.id} offer={o} />)}
        </div>
      </section> */}

      <section className="container mx-auto my-10">
        <h2 className="text-2xl font-bold mb-6">What Our Guests Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <TestimonialCard />
        </div>
      </section>
    </div>
  );
}
