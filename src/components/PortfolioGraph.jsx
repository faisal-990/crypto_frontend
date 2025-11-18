import React from "react";
import { useState, useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

function PortfolioGraph({ data }) {
  const [filter, setFilter] = useState("all"); // '7d', '30d', 'all'

  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];

    const now = new Date();
    let cutoffDate;

    switch (filter) {
      case "7d":
        cutoffDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "30d":
        cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      default:
        return data;
    }

    return data.filter((snapshot) => {
      const snapshotDate = new Date(snapshot.timestamp);
      return snapshotDate >= cutoffDate;
    });
  }, [data, filter]);

  const chartData = useMemo(() => {
    if (filteredData.length === 0) {
      return {
        labels: [],
        datasets: [],
      };
    }

    const sortedData = [...filteredData].sort(
      (a, b) => new Date(a.timestamp) - new Date(b.timestamp),
    );

    return {
      labels: sortedData.map((snapshot) => {
        const date = new Date(snapshot.timestamp);
        return date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        });
      }),
      datasets: [
        {
          label: "Portfolio Value",
          data: sortedData.map((snapshot) => snapshot.totalValue),
          borderColor: "#00C853",
          backgroundColor: "rgba(0, 200, 83, 0.1)",
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: "#00C853",
          pointBorderColor: "#FFFFFF",
          pointBorderWidth: 2,
        },
      ],
    };
  }, [filteredData]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#1A2033",
        titleColor: "#FFFFFF",
        bodyColor: "#B0B8C4",
        borderColor: "#2A3441",
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: function (context) {
            return `$${context.parsed.y.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: "#2A3441",
        },
        ticks: {
          color: "#B0B8C4",
        },
      },
      y: {
        grid: {
          color: "#2A3441",
        },
        ticks: {
          color: "#B0B8C4",
          callback: function (value) {
            return "$" + value.toLocaleString();
          },
        },
      },
    },
  };

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12 text-text-secondary">
        No history data yet. Click "Save Progress" to create your first
        snapshot.
      </div>
    );
  }

  return (
    <div>
      {/* Filter Buttons */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setFilter("7d")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === "7d"
              ? "bg-accent-green text-white"
              : "bg-bg-primary text-text-secondary hover:text-text-primary border border-border-color"
          }`}
        >
          7 Days
        </button>
        <button
          onClick={() => setFilter("30d")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === "30d"
              ? "bg-accent-green text-white"
              : "bg-bg-primary text-text-secondary hover:text-text-primary border border-border-color"
          }`}
        >
          30 Days
        </button>
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === "all"
              ? "bg-accent-green text-white"
              : "bg-bg-primary text-text-secondary hover:text-text-primary border border-border-color"
          }`}
        >
          All Time
        </button>
      </div>

      {/* Chart */}
      <div className="h-64">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}

export default PortfolioGraph;
