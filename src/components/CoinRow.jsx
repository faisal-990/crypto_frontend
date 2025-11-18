import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";
import React from "react";
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
);

function CoinRow({ coin, onClick }) {
  const sparklineData = coin.sparkline_in_7d?.price || [];

  const chartData = {
    labels: sparklineData.map((_, i) => i),
    datasets: [
      {
        data: sparklineData,
        borderColor:
          coin.price_change_percentage_24h >= 0 ? "#00C853" : "#D50000",
        backgroundColor:
          coin.price_change_percentage_24h >= 0
            ? "rgba(0, 200, 83, 0.1)"
            : "rgba(213, 0, 0, 0.1)",
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        enabled: false,
      },
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        display: false,
      },
      y: {
        display: false,
      },
    },
  };

  const isPositive = coin.price_change_percentage_24h >= 0;

  return (
    <div
      onClick={onClick}
      className="bg-bg-primary border border-border-color rounded-lg p-4 flex items-center justify-between cursor-pointer hover:border-accent-green/50 transition-all hover:shadow-lg"
    >
      <div className="flex items-center gap-6 flex-1">
        {/* Coin Name */}
        <div className="min-w-[150px]">
          <h3 className="text-lg font-semibold text-text-primary">
            {coin.name}
          </h3>
          <p className="text-sm text-text-secondary uppercase">{coin.symbol}</p>
        </div>

        {/* Price */}
        <div className="min-w-[120px]">
          <p className="text-text-primary font-medium">
            $
            {coin.current_price?.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>

        {/* 24h Change */}
        <div className="min-w-[100px]">
          <p
            className={`font-medium ${isPositive ? "text-accent-green" : "text-accent-red"}`}
          >
            {isPositive ? "+" : ""}
            {coin.price_change_percentage_24h?.toFixed(2)}%
          </p>
        </div>

        {/* Sparkline */}
        <div className="flex-1 max-w-[200px] h-12 ml-auto">
          {sparklineData.length > 0 ? (
            <Line data={chartData} options={chartOptions} />
          ) : (
            <div className="text-text-secondary text-sm">No data</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CoinRow;
