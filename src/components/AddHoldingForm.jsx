import { useState, useEffect } from "react";
import { getMarketData } from "../services/api";
import React from "react";
function AddHoldingForm({ onSubmit }) {
  const [coins, setCoins] = useState([]);
  const [selectedCoinId, setSelectedCoinId] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const response = await getMarketData();
        setCoins(response.data);
        if (response.data.length > 0) {
          setSelectedCoinId(response.data[0].id);
        }
      } catch (err) {
        console.error("Failed to fetch coins:", err);
      }
    };
    fetchCoins();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCoinId || !amount || parseFloat(amount) <= 0) {
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        userId: "1",
        coinId: selectedCoinId,
        amount: parseFloat(amount),
      });
      setAmount("");
    } catch (err) {
      console.error("Failed to add holding:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          Select Coin
        </label>
        <select
          value={selectedCoinId}
          onChange={(e) => setSelectedCoinId(e.target.value)}
          className="w-full px-4 py-2 bg-bg-primary border border-border-color rounded-lg text-text-primary focus:outline-none focus:border-accent-green focus:ring-2 focus:ring-accent-green/20"
          required
        >
          {coins.map((coin) => (
            <option key={coin.id} value={coin.id}>
              {coin.name} ({coin.symbol.toUpperCase()})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          Amount
        </label>
        <input
          type="number"
          step="0.00000001"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.5"
          className="w-full px-4 py-2 bg-bg-primary border border-border-color rounded-lg text-text-primary focus:outline-none focus:border-accent-green focus:ring-2 focus:ring-accent-green/20"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-2 bg-accent-green text-white rounded-lg font-medium hover:bg-green-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Adding..." : "Add Holding"}
      </button>
    </form>
  );
}

export default AddHoldingForm;
