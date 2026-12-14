import { useState } from "react";
import { useTravel, TravelProvider } from "./TravelContext";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useSearchParams,
  useNavigate,
} from "react-router-dom";
import "./App.css";
import DestinationCard from "./DestinationCard";
const plans = {
  Cheapest: {
    icon: "💰",
    rate: 4000,
    description: "Affordable hotels, local transport and budget-friendly food.",
  },
  Medium: {
    icon: "✈️",
    rate: 8000,
    description: "Comfortable hotels, better transport and more activities.",
  },
  Premium: {
    icon: "👑",
    rate: 15000,
    description: "Luxury hotels, private transport and premium experiences.",
  },
};

const destinations = [
  {
    id: 1,
    name: "Goa",
    country: "India",
    category: "Domestic",
    price: 18000,
    days: 4,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
    description:
      "Enjoy beautiful beaches, water sports and relaxing coastal views.",
  },
  {
    id: 2,
    name: "Jaipur",
    country: "India",
    category: "Domestic",
    price: 15000,
    days: 3,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=85",
    description:
      "Explore royal palaces, historic forts and colorful local markets.",
  },
  {
    id: 3,
    name: "Manali",
    country: "India",
    category: "Domestic",
    price: 18000,
    days: 4,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=85",
    description:
      "Enjoy mountain views, pine forests and the beauty of the Himalayas.",
  },
  {
    id: 4,
    name: "Shimla",
    country: "India",
    category: "Domestic",
    price: 16000,
    days: 3,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1000&q=85",
    description:
      "Discover beautiful hills, scenic views and charming mountain streets.",
  },
  {
    id: 5,
    name: "Mumbai",
    country: "India",
    category: "Domestic",
    price: 20000,
    days: 3,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=85",
    description:
      "Experience the Gateway of India, city life and famous beaches.",
  },
  {
    id: 6,
    name: "Dubai",
    country: "United Arab Emirates",
    category: "International",
    price: 65000,
    days: 4,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
    description:
      "Experience luxury shopping, iconic skyscrapers and desert adventures.",
  },
  {
    id: 7,
    name: "Singapore",
    country: "Singapore",
    category: "International",
    price: 55000,
    days: 4,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=85",
    description:
      "Explore beautiful gardens, modern attractions and exciting city life.",
  },
  {
    id: 8,
    name: "Paris",
    country: "France",
    category: "International",
    price: 85000,
    days: 5,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85",
    description:
      "Discover the Eiffel Tower, charming cafes and beautiful city streets.",
  },
  {
    id: 9,
    name: "Bali",
    country: "Indonesia",
    category: "International",
    price: 55000,
    days: 6,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85",
    description:
      "Relax on tropical beaches and explore temples and green rice terraces.",
  },
];

function Navbar() {
  const { darkMode, setDarkMode, favorites } = useTravel();
  const location = useLocation();
  const links = [
    { label: "Home", path: "/" },
    { label: "Destinations", path: "/destinations" },
    { label: "Bookings", path: "/booking" },
    { label: "Budget Planner", path: "/budget" },
    { label: "Expense Tracker", path: "/expense" },
    { label: "Contact", path: "/contact" },
  ];
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Travel<span>Sphere.</span>
      </Link>
      <div className="nav-links">
        {links.slice(0, 3).map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              location.pathname === link.path ? "active" : ""
            }
          >
            {link.label}
          </Link>
        ))}
        {favorites.length > 0 && (
          <Link
            to="/favorites"
            className={
              location.pathname === "/favorites" ? "active" : ""
            }
          >
            Favorites ♥ ({favorites.length})
          </Link>
        )}

        {links.slice(3).map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={
              location.pathname === link.path ? "active" : ""
            }
          >
            {link.label}
          </Link>
        ))}
        <button
          className="theme-button"
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}
function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">YOUR JOURNEY BEGINS HERE</p>
          <h1>
            Explore the world.
            <br />
            <span>Find your escape.</span>
          </h1>
          <p className="hero-description">
            Discover amazing experiences, plan unforgettable journeys
            and make memories that last a lifetime.
          </p>
          <Link to="/destinations" className="primary-button">
            Explore Destinations →
          </Link>
        </div>
      </section>
      <section className="home-intro">
        <p className="eyebrow">TRAVEL YOUR WAY</p>
        <h2>Your next adventure awaits.</h2>
        <p>
          Plan your trips, manage your travel budget and organize
          your travel expenses in one place.
        </p>
        <div className="feature-grid">
          <article className="feature-card">
            <span>🌍</span>
            <h3>Explore</h3>
            <p>Discover new places and exciting experiences.</p>
            <Link to="/destinations">Explore places →</Link>
          </article>
          <article className="feature-card">
            <span>🧳</span>
            <h3>Plan Your Trip</h3>
            <p>Choose your destination and plan your holiday.</p>
            <Link to="/booking">Plan your trip →</Link>
          </article>
          <article className="feature-card">
            <span>💰</span>
            <h3>Manage Budget</h3>
            <p>Keep your travel budget and expenses organized.</p>
            <Link to="/budget">Plan your budget →</Link>
          </article>
        </div>
      </section>
    </main>
  );
}
function Destinations() {
  const { favorites, toggleFavorite } = useTravel();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = destinations.filter((destination) => {
    const matchesSearch =
      `${destination.name} ${destination.country}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchesCategory =
      category === "All" || destination.category === category;
    return matchesSearch && matchesCategory;
  });
  return (
    <main className="destinations-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">EXPLORE THE WORLD</p>
          <h1>Popular Destinations</h1>
          <p>Discover some of the world's most beautiful places.</p>
        </div>
        <div className="destination-controls">
          <input
            type="search"
            placeholder="Search destinations..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search destinations"
          />
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter destinations"
          >
            <option value="All">All destinations</option>
            <option value="Domestic">Domestic</option>
            <option value="International">International</option>
          </select>
        </div>
      </div>
      <div className="destination-grid">
  {filtered.map((destination) => (
    <DestinationCard
      key={destination.id}
      place={destination}
      isFavorite={favorites.includes(destination.id)}
      onToggleFavorite={toggleFavorite}
    />
  ))}
</div>
      {filtered.length === 0 && (
        <p className="empty-message">No destinations found.</p>
      )}
    </main>
  );
}
function Favorites() {
const { favorites, toggleFavorite } = useTravel();
  const savedDestinations = destinations.filter((destination) =>
    favorites.includes(destination.id)
  );
  return (
    <main className="destinations-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR SAVED PLACES</p>
          <h1>My Favorites ♥</h1>
          <p>Your favorite destinations in one place.</p>
        </div>
      </div>
      {savedDestinations.length === 0 ? (
        <div className="empty-panel">
          <h2>No favorites yet</h2>
          <p>Click a heart on any destination to save it here.</p>
          <Link to="/destinations" className="primary-button">
            Explore Destinations →
          </Link>
        </div>
      ) : (
        <div className="destination-grid">
  {savedDestinations.map((destination) => (
    <DestinationCard
      key={destination.id}
      place={destination}
      isFavorite={true}
      onToggleFavorite={toggleFavorite}
      showCategory={false}
    />
  ))}
</div>
      )}
    </main>
  );
}

function Booking() {
  const [searchParams] = useSearchParams();
  const { bookings, addBooking } = useTravel();

  const [name, setName] = useState("");
  const [destination, setDestination] = useState(searchParams.get("destination") || "");
  const [pickup, setPickup] = useState(searchParams.get("pickup") || "");
  const [date, setDate] = useState(searchParams.get("date") || "");
  const [returnDate, setReturnDate] = useState(searchParams.get("returnDate") || "");
  const [people, setPeople] = useState(Number(searchParams.get("people")) || 1);
  const [budget, setBudget] = useState(Number(searchParams.get("budget")) || 0);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    addBooking({
      id: Date.now(),
      name,
      pickup,
      destination,
      date,
      returnDate,
      people: Number(people),
      budget: Number(budget),
    });

    setMessage("Your trip has been saved successfully!");
    setName("");
  }

  return (
    <main className="simple-page">
      <p className="eyebrow">YOUR NEXT ADVENTURE</p>
      <h1>Plan Your Trip</h1>
      <p>Your details from the Budget Planner are filled in below.</p>

      <form className="travel-form" onSubmit={handleSubmit}>
        <label>
          Full name
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
          />
        </label>

        <label>
          Pickup Location
          <input
            required
            value={pickup}
            onChange={(event) => setPickup(event.target.value)}
          />
        </label>

        <label>
          Destination
          <select
            required
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          >
            <option value="">Choose a destination</option>
            {destinations.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Departure Date
          <input
            required
            type="date"
            min={new Date().toISOString().slice(0, 10)}
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>

        <label>
          Return Date
          <input
            required
            type="date"
            min={date || new Date().toISOString().slice(0, 10)}
            value={returnDate}
            onChange={(event) => setReturnDate(event.target.value)}
          />
        </label>

        <label>
          Number of travellers
          <input
            required
            type="number"
            min="1"
            max="20"
            value={people}
            onChange={(event) => setPeople(event.target.value)}
          />
        </label>

        <label>
          Estimated Budget (₹)
          <input
            type="number"
            value={budget}
            readOnly
          />
        </label>

        <button type="submit" className="primary-button">
          Save Trip →
        </button>
      </form>

      {message && <p className="success-message">{message}</p>}

      <section className="saved-bookings">
        <h2>My Bookings</h2>
        {bookings.length === 0 ? (
          <p>No trips booked yet.</p>
        ) : (
          bookings.map((booking) => (
            <article className="booking-card" key={booking.id}>
              <h3>{booking.destination}</h3>
              <p>Traveller: {booking.name}</p>
              <p>Pickup: {booking.pickup}</p>
              <p>Departure: {booking.date}</p>
              <p>Return: {booking.returnDate}</p>
              <p>Travellers: {booking.people}</p>
              <p>
                Estimated Budget: ₹
                {Number(booking.budget || 0).toLocaleString("en-IN")}
              </p>
            </article>
          ))
        )}
      </section>
    </main>
  );
}


function Budget() {
  const navigate = useNavigate();

  const [selectedPlan, setSelectedPlan] = useState("Cheapest");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [travellers, setTravellers] = useState(1);
  const [interests, setInterests] = useState("");
  const [hotelPerDay, setHotelPerDay] = useState(0);
  const [transportPerDay, setTransportPerDay] = useState(0);
  const [activitiesPerDay, setActivitiesPerDay] = useState(0);
  const [saved, setSaved] = useState(false);

  const [aiSuggestion, setAiSuggestion] = useState("");
  const [itinerary, setItinerary] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  let days = 0;
  if (departureDate && returnDate) {
    const start = new Date(`${departureDate}T00:00:00`);
    const end = new Date(`${returnDate}T00:00:00`);
    days = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
  }

  const dailyRate = plans[selectedPlan].rate;
  const extraDailyCost =
    Number(hotelPerDay) +
    Number(transportPerDay) +
    Number(activitiesPerDay);
  const totalPerDay = dailyRate + extraDailyCost;
  const totalBudget = days > 0 ? days * totalPerDay * Number(travellers) : 0;

  function getPlanDetails() {
    return {
      budgetType: selectedPlan,
      pickupLocation: pickup.trim(),
      destination,
      departureDate,
      returnDate,
      numberOfDays: days,
      travellers: Number(travellers),
      interests,
      planCostPerDay: dailyRate,
      hotelPerDay: Number(hotelPerDay),
      transportPerDay: Number(transportPerDay),
      activitiesPerDay: Number(activitiesPerDay),
      totalCostPerDay: totalPerDay,
      estimatedBudget: totalBudget,
      aiSuggestion,
      itinerary,
    };
  }

  function validateTravelDetails() {
    if (!pickup.trim()) {
      setAiError("Please enter your pickup location.");
      return false;
    }
    if (!destination) {
      setAiError("Please select your destination.");
      return false;
    }
    if (!departureDate || !returnDate || days < 1) {
      setAiError("Please select valid departure and return dates.");
      return false;
    }
    if (Number(travellers) < 1 || Number(travellers) > 20) {
      setAiError("Please enter between 1 and 20 travellers.");
      return false;
    }
    return true;
  }

  async function generateAIBudget() {
    setAiError("");
    setAiSuggestion("");
    setItinerary([]);

    if (!validateTravelDetails()) return;

    if (!apiKey) {
      setAiError(
        "Gemini API key not found. Add VITE_GEMINI_API_KEY to your .env file and restart Vite."
      );
      return;
    }

    setAiLoading(true);

    const prompt = `
You are an experienced travel budget planner.
Create a realistic estimated trip budget and a simple day-wise itinerary.

Trip details:
Pickup location: ${pickup}
Destination: ${destination}
Departure date: ${departureDate}
Return date: ${returnDate}
Number of days: ${days}
Number of travellers: ${travellers}
Travel interests: ${interests || "General sightseeing"}
Selected TravelSphere plan: ${selectedPlan}
TravelSphere base plan rate per person per day: INR ${dailyRate}

Return ONLY valid JSON. Do not use markdown or code fences.
Use this exact JSON structure:
{
  "budgetType": "Cheapest",
  "hotelPerDay": 0,
  "transportPerDay": 0,
  "activitiesPerDay": 0,
  "suggestion": "A short explanation of the suggested budget.",
  "itinerary": [
    { "day": 1, "title": "Day title", "activities": "Activities for this day." }
  ]
}

Rules:
- budgetType must be Cheapest, Medium, or Premium.
- Cost fields must be non-negative numbers in Indian Rupees per person per day.
- Return exactly ${days} itinerary items, one for each day.
- Keep the itinerary practical for the destination and stated interests.
- Do not claim that hotels, transport, tickets, or bookings are confirmed.
`;

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: prompt }],
              },
            ],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.7,
            },
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error?.message || `Gemini request failed (${response.status}).`
        );
      }

      const answer = data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("");

      if (!answer) {
        throw new Error("Gemini did not return a response. Please try again.");
      }

      const result = JSON.parse(answer);

      const validPlans = ["Cheapest", "Medium", "Premium"];
      const validCosts = [
        result.hotelPerDay,
        result.transportPerDay,
        result.activitiesPerDay,
      ];

      if (
        !validPlans.includes(result.budgetType) ||
        !validCosts.every(
          (value) => Number.isFinite(Number(value)) && Number(value) >= 0
        ) ||
        !Array.isArray(result.itinerary)
      ) {
        throw new Error("Gemini returned an invalid budget. Please try again.");
      }

      setSelectedPlan(result.budgetType);
      setHotelPerDay(Number(result.hotelPerDay));
      setTransportPerDay(Number(result.transportPerDay));
      setActivitiesPerDay(Number(result.activitiesPerDay));
      setAiSuggestion(result.suggestion || "Your AI budget is ready.");

      setItinerary(
        result.itinerary.map((item, index) => ({
          day: Number(item.day) || index + 1,
          title: item.title || `Day ${index + 1}`,
          activities: item.activities || "",
        }))
      );

      setSaved(false);
    } catch (error) {
      setAiError(error.message || "Unable to generate your AI budget.");
    } finally {
      setAiLoading(false);
    }
  }

  function saveBudgetPlan() {
    setAiError("");
    if (!validateTravelDetails()) return;

    localStorage.setItem(
      "travelSphereBudgetPlan",
      JSON.stringify(getPlanDetails())
    );
    setSaved(true);
  }

  function planTrip() {
    setAiError("");
    if (!validateTravelDetails()) return;

    if (!aiSuggestion) {
      setAiError("Please generate your AI budget before planning the trip.");
      return;
    }

    const planDetails = getPlanDetails();

    localStorage.setItem(
      "travelSphereBudgetPlan",
      JSON.stringify(planDetails)
    );

    const params = new URLSearchParams({
      destination,
      pickup: pickup.trim(),
      date: departureDate,
      returnDate,
      people: String(travellers),
      budget: String(totalBudget),
    });

    navigate(`/booking?${params.toString()}`);
  }

  return (
    <main className="budget-plan-page">
      <p className="eyebrow">PLAN YOUR TRIP SMARTLY</p>
      <h1>AI Travel Budget Planner</h1>
      <p>
        Enter your travel details. Gemini will suggest a budget and a day-wise
        travel plan.
      </p>

      <div className="budget-options">
        {Object.entries(plans).map(([name, plan]) => (
          <button
            type="button"
            key={name}
            className={`budget-option ${
              selectedPlan === name ? "selected-plan" : ""
            }`}
            onClick={() => {
              setSelectedPlan(name);
              setSaved(false);
            }}
          >
            <span>{plan.icon}</span>
            <h2>{name}</h2>
            <h3>₹{plan.rate.toLocaleString("en-IN")} / day</h3>
            <p>{plan.description}</p>
            <strong>
              {selectedPlan === name ? "✓ Selected" : "Select Plan"}
            </strong>
          </button>
        ))}
      </div>

      <form
        className="travel-form budget-plan-form"
        onSubmit={(event) => {
          event.preventDefault();
          saveBudgetPlan();
        }}
      >

        <label>
          Pickup Location
          <input
            type="text"
            required
            placeholder="Enter your pickup location"
            value={pickup}
            onChange={(event) => {
              setPickup(event.target.value);
              setSaved(false);
            }}
          />
        </label>

        <label>
          Destination
          <select
            required
            value={destination}
            onChange={(event) => {
              setDestination(event.target.value);
              setSaved(false);
            }}
          >
            <option value="">Choose your destination</option>
            {destinations.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Departure Date
          <input
            type="date"
            required
            min={today}
            value={departureDate}
            onChange={(event) => {
              const nextDate = event.target.value;
              setDepartureDate(nextDate);
              setSaved(false);
              setAiSuggestion("");
              setItinerary([]);
              if (returnDate && nextDate > returnDate) {
                setReturnDate("");
              }
            }}
          />
        </label>

        <label>
          Return Date
          <input
            type="date"
            required
            min={departureDate || today}
            value={returnDate}
            onChange={(event) => {
              setReturnDate(event.target.value);
              setSaved(false);
              setAiSuggestion("");
              setItinerary([]);
            }}
          />
        </label>

        <label>
          Number of Days
          <input
            type="number"
            value={days > 0 ? days : ""}
            placeholder="Select departure and return dates"
            readOnly
          />
        </label>

        <label>
          Number of Travellers
          <input
            type="number"
            min="1"
            max="20"
            required
            value={travellers}
            onChange={(event) => {
              setTravellers(event.target.value);
              setSaved(false);
            }}
          />
        </label>

        <h2>Additional Daily Expenses</h2>

        <div className="daily-cost-grid">
          <label>
            Hotel per day (₹)
            <input
              type="number"
              min="0"
              step="1"
              value={hotelPerDay}
              onChange={(event) => {
                setHotelPerDay(event.target.value);
                setSaved(false);
              }}
              placeholder="Hotel cost per person"
            />
          </label>

          <label>
            Transport per day (₹)
            <input
              type="number"
              min="0"
              step="1"
              value={transportPerDay}
              onChange={(event) => {
                setTransportPerDay(event.target.value);
                setSaved(false);
              }}
              placeholder="Transport cost per person"
            />
          </label>

          <label>
            Activities per day (₹)
            <input
              type="number"
              min="0"
              step="1"
              value={activitiesPerDay}
              onChange={(event) => {
                setActivitiesPerDay(event.target.value);
                setSaved(false);
              }}
              placeholder="Activities cost per person"
            />
          </label>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={generateAIBudget}
          disabled={aiLoading}
        >
          {aiLoading ? "Generating Best Budget..." : "✨ Generate Best Budget"}
        </button>

        {aiError && <p className="error-message">{aiError}</p>}

        {aiSuggestion && (
          <div className="budget-result">
            <h2>✨ Gemini's Budget Suggestion</h2>
            <p>{aiSuggestion}</p>
          </div>
        )}

        <div className="budget-result">
          <p>Selected Budget Plan</p>
          <h2>{selectedPlan}</h2>
          <p>Plan cost per person per day: ₹{dailyRate.toLocaleString("en-IN")}</p>
          <p>Hotel per person per day: ₹{Number(hotelPerDay).toLocaleString("en-IN")}</p>
          <p>Transport per person per day: ₹{Number(transportPerDay).toLocaleString("en-IN")}</p>
          <p>Activities per person per day: ₹{Number(activitiesPerDay).toLocaleString("en-IN")}</p>
          <p>
            <strong>
              Total cost per person per day: ₹{totalPerDay.toLocaleString("en-IN")}
            </strong>
          </p>
          <p>Number of days: {days > 0 ? days : "Not selected"}</p>
          <p>Number of travellers: {travellers}</p>
          <h2>Total Estimated Budget</h2>
          <h2>₹{totalBudget.toLocaleString("en-IN")}</h2>
          <p>This is an estimate, not a confirmed travel price.</p>
        </div>

        {itinerary.length > 0 && (
          <div className="budget-result">
            <h2>Suggested Day-wise Itinerary</h2>
            {itinerary.map((item) => (
              <div key={item.day}>
                <h3>Day {item.day}: {item.title}</h3>
                <p>{item.activities}</p>
              </div>
            ))}
          </div>
        )}

        <button type="submit" className="primary-button">
          Plan Trip →
        </button>

        
      </form>

      {saved && (
        <div className="success-message">
          <h3>✓ Your Budget Plan has been saved!</h3>
          <p>Pickup Location: {pickup}</p>
          <p>Destination: {destination}</p>
          <p>Departure: {departureDate}</p>
          <p>Return: {returnDate}</p>
          <p>Duration: {days} days</p>
          <p>Travellers: {travellers}</p>
          <p>Plan: {selectedPlan}</p>
          <p>Hotel per day: ₹{Number(hotelPerDay).toLocaleString("en-IN")}</p>
          <p>Transport per day: ₹{Number(transportPerDay).toLocaleString("en-IN")}</p>
          <p>Activities per day: ₹{Number(activitiesPerDay).toLocaleString("en-IN")}</p>
          <p>Total cost per person per day: ₹{totalPerDay.toLocaleString("en-IN")}</p>
          <p>Total Estimated Budget: ₹{totalBudget.toLocaleString("en-IN")}</p>
        </div>
      )}
    </main>
  );
}


function Expense() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  // Read the estimated budget saved by the Budget Planner.
  const savedPlan = JSON.parse(
    localStorage.getItem("travelSphereBudgetPlan") || "null"
  );
  const estimatedBudget = Number(savedPlan?.estimatedBudget || 0);
  const remainingBudget = estimatedBudget - total;

  function addExpense(event) {
    event.preventDefault();
    setExpenses((previous) => [
      ...previous,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
        category,
      },
    ]);
    setTitle("");
    setAmount("");
  }
  return (
    <main className="simple-page">
      <p className="eyebrow">TRACK YOUR SPENDING</p>
      <h1>Expense Tracker</h1>
      <div className="budget-result">
        <p>Total expenses</p>
        <h2>₹{total.toLocaleString("en-IN")}</h2>
      </div>

      <div className="budget-result">
        <h2>Budget Summary</h2>
        {savedPlan ? (
          <>
            <p>Estimated Budget: ₹{estimatedBudget.toLocaleString("en-IN")}</p>
            <p>Total Expenses: ₹{total.toLocaleString("en-IN")}</p>
            <p>
              <strong>
                Remaining Budget: ₹{remainingBudget.toLocaleString("en-IN")}
              </strong>
            </p>
            {remainingBudget < 0 && (
              <p className="error-message">
                You have exceeded your estimated budget by ₹
                {Math.abs(remainingBudget).toLocaleString("en-IN")}.
              </p>
            )}
          </>
        ) : (
          <p>Please save or plan a trip in the Budget Planner first to see your remaining budget.</p>
        )}
      </div>

      <form className="travel-form" onSubmit={addExpense}>
        <label>
          Expense name
          <input
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Dinner"
          />
        </label>
        <label>
          Amount (₹)
          <input
            required
            type="number"
            min="1"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Enter amount"
          />
        </label>
        <label>
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option>Food</option>
            <option>Hotel</option>
            <option>Transport</option>
            <option>Activities</option>
            <option>Shopping</option>
            <option>Other</option>
          </select>
        </label>
        <button type="submit" className="primary-button">
          Add Expense +
        </button>
      </form>
      <section className="expense-list">
        <h2>Your Expenses</h2>
        {expenses.length === 0 && <p>No expenses added yet.</p>}
        {expenses.map((item) => (
          <article className="expense-row" key={item.id}>
            <div>
              <strong>{item.title}</strong>
              <p>{item.category}</p>
            </div>
            <strong>₹{item.amount.toLocaleString("en-IN")}</strong>
            <button
              className="delete-button"
              type="button"
              onClick={() =>
                setExpenses((previous) =>
                  previous.filter((expense) => expense.id !== item.id)
                )
              }
            >
              Delete
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <main className="simple-page">
      <p className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p>
      <h1>Contact Us</h1>
      <p>Have a question? Send us a message.</p>
      <form
        className="travel-form"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <label>
          Your name
          <input required placeholder="Enter your name" />
        </label>
        <label>
          Email address
          <input
            required
            type="email"
            placeholder="Enter your email"
          />
        </label>
        <label>
          Message
          <textarea
            required
            rows="5"
            placeholder="Write your message..."
          />
        </label>
        <button type="submit" className="primary-button">
          Send Message →
        </button>
      </form>
      {sent && (
        <p className="success-message">
          Your message has been submitted successfully.
        </p>
      )}
    </main>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="logo">
        Travel<span>Sphere.</span>
      </Link>
      <p>Discover the world, one journey at a time.</p>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/destinations">Destinations</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <p>
        © {new Date().getFullYear()} TravelSphere. All rights reserved.
      </p>
    </footer>
  );
}
function AppLayout() {
  const { darkMode } = useTravel();
  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/expense" element={<Expense />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="*"
          element={
            <main className="simple-page">
              <h1>Page not found</h1>
              <Link to="/" className="primary-button">
                Back to Home
              </Link>
            </main>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <TravelProvider>
        <AppLayout />
      </TravelProvider>
    </BrowserRouter>
  );
}