import { useParams } from "react-router-dom";
import TradingViewWidget from "../components/TradingViewWidget";
import React from "react";
function CoinDetailPage() {
  const { id } = useParams();

  // Map CoinGecko IDs to TradingView symbols
  const getTradingViewSymbol = (coinId) => {
    const symbolMap = {
      bitcoin: "BTCUSD",
      ethereum: "ETHUSD",
      tether: "USDTUSD",
      ripple: "XRPUSD",
      binancecoin: "BNBUSD",
    };
    return symbolMap[coinId.toLowerCase()] || `${coinId.toUpperCase()}USD`;
  };

  const tradingViewSymbol = getTradingViewSymbol(id);

  return (
    <div className="space-y-6">
      <div className="bg-bg-secondary border border-border-color rounded-xl p-6">
        <h1 className="text-2xl font-bold text-text-primary mb-4 capitalize">
          {id.replace(/([A-Z])/g, " $1").trim()}
        </h1>
        <TradingViewWidget symbol={tradingViewSymbol} />
      </div>
    </div>
  );
}

export default CoinDetailPage;
