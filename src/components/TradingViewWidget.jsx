import { useEffect, useRef } from "react";
import React from "react";
function TradingViewWidget({ symbol }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous content
    containerRef.current.innerHTML = "";

    // Create script element
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          autosize: true,
          symbol: symbol,
          interval: "D",
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1",
          locale: "en",
          toolbar_bg: "#1A2033",
          enable_publishing: false,
          allow_symbol_change: true,
          container_id: containerRef.current.id,
          backgroundColor: "#1A2033",
          gridColor: "#2A3441",
          studies_overrides: {},
        });
      }
    };

    document.head.appendChild(script);

    return () => {
      // Cleanup
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [symbol]);

  return (
    <div className="w-full">
      <div
        id={`tradingview_${symbol}`}
        ref={containerRef}
        className="h-[600px] w-full"
      />
    </div>
  );
}

export default TradingViewWidget;
