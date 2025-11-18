import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getMarketData } from "../services/api";
import CoinRow from "../components/CoinRow";
import React from "react";
function MarketPage() {
  const [marketData, setMarketData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        const response = await getMarketData();
        setMarketData(response.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to fetch market data");
      } finally {
        setLoading(false);
      }
    };

    fetchMarketData();
    // Refresh every 5 minutes (cache is 5 minutes on backend)
    const interval = setInterval(fetchMarketData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCoinClick = (coinId) => {
    navigate(`/coin/${coinId}`);
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-text-secondary">
        Loading market data...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
        <h1 className="text-2xl font-bold text-text-primary mb-6">
          Market Overview
        </h1>

        {error && (
          <div className="bg-accent-red/10 border border-accent-red text-accent-red px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {marketData.length === 0 && !error ? (
          <div className="text-center py-8 text-text-secondary">
            No market data available
          </div>
        ) : (
          <div className="space-y-2">
            {marketData.map((coin) => (
              <CoinRow
                key={coin.id}
                coin={coin}
                onClick={() => handleCoinClick(coin.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MarketPage;
