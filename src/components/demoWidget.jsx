import React, { useEffect, useRef } from "react";

export default function Demotest() {
  // 1. Create a ref to attach to the container div
  const containerRef = useRef(null);

  // 2. Use useEffect to run code after the component mounts
  useEffect(() => {
    // Prevent script from loading multiple times
    if (!containerRef.current || containerRef.current.querySelector("script")) {
      return;
    }

    // 3. Create the <script> element
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
    script.type = "text/javascript";
    script.async = true;

    // 4. Define the widget configuration as a JSON object
    const config = {
      symbol: "BINANCE:SOLUSDT",
      width: "100%",
      height: "100%",
      locale: "en",
      dateRange: "1D",
      colorTheme: "light",
      trendLineColor: "rgba(152, 0, 255, 1)",
      underLineColor: "rgba(152, 0, 255, 1)",
      underLineBottomColor: "rgba(0, 255, 255, 0)",
      isTransparent: false,
      autosize: true,
      largeChartUrl: "",
      chartOnly: false,
      noTimeScale: false,
    };

    // 5. Set the script's innerHTML to the JSON config string
    // The TradingView script reads this configuration
    script.innerHTML = JSON.stringify(config);

    // 6. Append the script to the container div
    containerRef.current.appendChild(script);

    // Note: No cleanup function is strictly needed here,
    // as React will remove the entire containerRef div on unmount,
    // including the widget and the script.
  }, []); // The empty array [] means this effect runs only once on mount

  return (
    // 7. Render the container div and attach the ref
    // We must give the container a specific size,
    // otherwise "height: 100%" will collapse to 0.
    <div
      className="tradingview-widget-container"
      ref={containerRef}
      style={{ height: "400px", width: "100%" }}
    >
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright">
        <a
          href="https://www.tradingview.com/symbols/SOLUSDT/?exchange=BINANCE&amp;utm_source=www.tradingview.com&amp;utm_medium=widget_new&amp;utm_campaign=mini-symbol-overview"
          rel="noopener nofollow"
          target="_blank"
        >
          <span className="blue-text">SOLUSDT rate</span>
        </a>
        <span className="trademark"> by TradingView</span>
      </div>
    </div>
  );
}
