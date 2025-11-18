import { useState, useEffect } from "react";
import {
  getPortfolio,
  addHolding,
  deleteHolding,
  getPortfolioHistory,
  createSnapshot,
} from "../services/api";
import HoldingsList from "../components/HoldingsList";
import AddHoldingForm from "../components/AddHoldingForm";
import PortfolioGraph from "../components/PortfolioGraph";
import React from "react";
function PortfolioPage() {
  const [portfolio, setPortfolio] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPortfolio = async () => {
    try {
      const response = await getPortfolio();
      setPortfolio(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch portfolio");
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await getPortfolioHistory();
      setHistory(response.data);
    } catch (err) {
      console.error("Failed to fetch history:", err);
    }
  };

  useEffect(() => {
    fetchPortfolio();
    fetchHistory();
  }, []);

  const handleAddHolding = async (holdingData) => {
    try {
      await addHolding(holdingData);
      await fetchPortfolio();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add holding");
    }
  };

  const handleDeleteHolding = async (id) => {
    try {
      await deleteHolding(id);
      await fetchPortfolio();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to delete holding");
    }
  };

  const handleSaveSnapshot = async () => {
    if (!portfolio?.totalValue) return;
    try {
      await createSnapshot({
        userId: "1",
        totalValue: portfolio.totalValue,
      });
      await fetchHistory();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save snapshot");
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-text-secondary">
        Loading portfolio...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Total Portfolio Value */}
      <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
        <h2 className="text-text-secondary text-sm font-medium mb-2">
          Total Portfolio Value
        </h2>
        <p className="text-4xl font-bold text-text-primary">
          $
          {portfolio?.totalValue?.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }) || "0.00"}
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-accent-red/10 border border-accent-red text-accent-red px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Portfolio History Graph */}
      <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-text-primary">
            Portfolio History
          </h2>
          <button
            onClick={handleSaveSnapshot}
            className="px-4 py-2 bg-accent-green text-white rounded-lg font-medium hover:bg-green-400 transition-colors"
          >
            Save Progress
          </button>
        </div>
        <PortfolioGraph data={history} />
      </div>

      {/* Add Holding Form */}
      <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">
          Add Holding
        </h2>
        <AddHoldingForm onSubmit={handleAddHolding} />
      </div>

      {/* Holdings List */}
      <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">
          Your Holdings
        </h2>
        <HoldingsList
          holdings={portfolio?.holdings || []}
          onDelete={handleDeleteHolding}
        />
      </div>
    </div>
  );
}

export default PortfolioPage;
