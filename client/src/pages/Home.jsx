import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1600",
    title: "The Art of Confident Discovery",
    subtitle: "Curated journeys designed for the discerning explorer.",
  },
  {
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1600",
    title: "Discover Beautiful Beaches",
    subtitle: "Experience the most beautiful coastal destinations",
  },
  {
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600",
    title: "Adventure In The Mountains",
    subtitle: "Explore breathtaking mountain landscapes",
  },
];

const categories = [
  "All-inclusive",
  "Pet Friendly",
  "Wellness & Spa",
  "Adventure",
  "Cultural Heritage",
  "Private Charters",
];

function Home() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All-inclusive");
  const [destination, setDestination] = useState("");

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    arrows: false,
  };

  return (
    <div className="font-sans">

      {/* Hero Slider with Search */}
      <div className="relative">
        <Slider {...settings}>
          {slides.map((slide, index) => (
            <div key={index}>
              <div
                className="relative text-white flex flex-col justify-center px-16"
                style={{
                  backgroundImage: `url('${slide.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  minHeight: "100vh",
                }}
              >
                <div className="absolute inset-0 bg-black opacity-40"></div>
                <div className="relative z-10 max-w-2xl mt-20">
                  <h1 className="text-6xl font-extrabold mb-4 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg mb-10 text-gray-200">
                    {slide.subtitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Search Bar */}
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-3xl px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-4 flex gap-4 items-center">
            <div className="flex-1">
              <p className="text-xs text-gray-400 uppercase font-semibold mb-1">
                Destination
              </p>
              <input
                type="text"
                placeholder="Where to?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full outline-none text-gray-800 font-semibold"
              />
            </div>
            <button
              onClick={() => navigate(`/packages?search=${destination}`)}
              className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Seasonal Masterpieces */}
      <div className="py-16 px-8 bg-white">
        <p className="text-orange-500 text-sm font-semibold uppercase mb-2">
          Curation
        </p>
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Seasonal Masterpieces
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
          <div
            onClick={() => navigate("/packages")}
            className="relative rounded-2xl overflow-hidden cursor-pointer group col-span-2 h-80"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black opacity-30 group-hover:opacity-40 transition"></div>
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <span className="bg-white text-gray-800 text-xs px-3 py-1 rounded-full font-semibold mb-3 inline-block">
                All-Inclusive
              </span>
              <h3 className="text-2xl font-bold mb-1">Ubud Private Sanctuary</h3>
              <p className="text-gray-200 text-sm mb-3">
                Experience total immersion in spiritual heart of Indonesia
              </p>
              <p className="font-bold text-lg">
                Rs.32,000{" "}
                <span className="text-gray-300 font-normal text-sm">/person</span>
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div
              onClick={() => navigate("/packages")}
              className="relative rounded-2xl overflow-hidden cursor-pointer group h-36"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-black opacity-30 group-hover:opacity-40 transition"></div>
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <h3 className="font-bold text-lg">Alpine Luxe</h3>
                <p className="text-sm text-gray-200">Rs.22,000 Starting</p>
              </div>
            </div>
            <div
              onClick={() => navigate("/packages")}
              className="relative rounded-2xl overflow-hidden cursor-pointer group h-36"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-black opacity-30 group-hover:opacity-40 transition"></div>
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <h3 className="font-bold text-lg">Coastal Heritage</h3>
                <p className="text-sm text-gray-200">Rs.18,000 Starting</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Beyond Destination - Dark Section */}
      <div className="bg-gray-900 py-16 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden h-80">
            <img
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800"
              alt="Experience"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-white">
            <p className="text-orange-500 text-sm font-semibold uppercase mb-2">
              The Experience
            </p>
            <h2 className="text-4xl font-bold mb-6">Beyond the Destination</h2>
            <p className="text-gray-400 mb-8">
              We don't just book trips. We engineer experiences that blend the
              thrill of discovery with the precision of high-end logistics.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-800 p-4 rounded-xl">
                <p className="text-2xl mb-2">🛡️</p>
                <h4 className="font-bold mb-1">Total Security</h4>
                <p className="text-gray-400 text-sm">
                  24/7 concierge support and premium travel protection
                </p>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl">
                <p className="text-2xl mb-2">💎</p>
                <h4 className="font-bold mb-1">Vetted Luxury</h4>
                <p className="text-gray-400 text-sm">
                  Every property is hand-selected by our editorial team
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate("/packages")}
              className="bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="py-10 px-8 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-semibold text-sm transition ${
                activeCategory === cat
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 py-12 px-8 border-t border-gray-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-gray-800 text-lg mb-3">
              Travel Planner
            </h3>
            <p className="text-gray-500 text-sm">
              Designing the future of luxury travel through technology and
              human expertise.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-3">Company</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li>Our Story</li>
              <li>Careers</li>
              <li>Partners</li>
              <li>Press</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-3">Destinations</h4>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li>Southeast Asia</li>
              <li>European Coast</li>
              <li>African Safaris</li>
              <li>Nordic Fjords</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-3"></h4>
            <p className="text-gray-500 text-sm mb-3">
              
            </p>
            <div className="flex gap-2">
             
              
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-gray-200 flex justify-between text-gray-400 text-sm">
          <p>© 2024 Travel Planner. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;