import React from "react";
function HoldingsList({ holdings, onDelete }) {
  if (holdings.length === 0) {
    return (
      <div className="text-center py-8 text-text-secondary">
        No holdings yet. Add your first cryptocurrency holding above.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {holdings.map((holding) => (
        <div
          key={holding.id}
          className="bg-bg-primary border border-border-color rounded-lg p-4 flex items-center justify-between hover:border-accent-green/50 transition-colors"
        >
          <div className="flex-1">
            <div className="flex items-center gap-4">
              <div>
                <h3 className="text-lg font-semibold text-text-primary capitalize">
                  {holding.coinId}
                </h3>
                <p className="text-sm text-text-secondary">
                  Amount: {holding.amount}
                </p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-text-primary font-medium">
                  $
                  {holding.currentPrice?.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
                <p className="text-text-secondary text-sm">per coin</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-text-primary">
                  $
                  {holding.currentValue?.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
                <p className="text-text-secondary text-sm">total value</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => onDelete(holding.id)}
            className="ml-4 px-4 py-2 bg-accent-red text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default HoldingsList;
