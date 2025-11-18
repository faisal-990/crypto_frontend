import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import React from "react";
import PortfolioPage from "./pages/PortfolioPage";
import MarketPage from "./pages/MarketPage";
import CoinDetailPage from "./pages/CoinDetailPage";
import "./App.css";
import Demotest from "./components/demoWidget";

function Navigation() {
  const location = useLocation();

  return (
    // FIXED: 'bg-secondary' and 'border-borderColor'
    <nav className="bg-secondary border-b border-borderColor sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <Link
          to="/"
          // FIXED: 'from-accentGreen'
          className="text-2xl font-bold bg-gradient-to-r from-accentGreen to-green-400 bg-clip-text text-transparent"
        >
          CryptoTrack
        </Link>
        <div className="flex gap-8">
          <Link
            to="/"
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              location.pathname === "/"
                ? // FIXED: 'text-accentGreen' and 'bg-accentGreen/10'
                  "text-accentGreen bg-accentGreen/10"
                : // FIXED: 'text-textSecondary' and 'hover:text-textPrimary'
                  "text-textSecondary hover:text-textPrimary hover:bg-white/5"
            }`}
          >
            Portfolio
          </Link>
          <Link
            to="/market"
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              location.pathname === "/market"
                ? // FIXED: 'text-accentGreen' and 'bg-accentGreen/10'
                  "text-accentGreen bg-accentGreen/10"
                : // FIXED: 'text-textSecondary' and 'hover:text-textPrimary'
                  "text-textSecondary hover:text-textPrimary hover:bg-white/5"
            }`}
          >
            Market
          </Link>
        </div>
      </div>
    </nav>
  );
}

function App() {
  // // return <Demotest />;
  // This is your real, uncommented app
  return (
    <Router>
      {/* FIXED: 'bg-primary' */}
      <div className="min-h-screen bg-primary">
        <Navigation />
        <main className="max-w-7xl mx-auto px-8 py-8">
          <Routes>
            <Route path="/" element={<PortfolioPage />} />
            <Route path="/market" element={<MarketPage />} />
            <Route path="/coin/:id" element={<CoinDetailPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
