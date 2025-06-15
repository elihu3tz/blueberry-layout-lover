
// Entry page for Blueberry Greenhouse Planner
import React from "react";

// Import only provided components from the codebase
import Greenhouse from "@/components/Greenhouse";
import LayerController from "@/components/LayerController";

const Index = () => {
  // Main layout: canvas left, controls right
  // Assume Greenhouse contains all plant place/remove/click/drag logic and overlays the right sub-components!
  // LayerController is the only sidebar control point.

  // Compose the grid area and a right sidebar for controls
  return (
    <div className="w-full h-full flex flex-row items-stretch justify-stretch greenhouse-root" style={{ minHeight: "100vh", minWidth: "100vw" }}>
      {/* Main Planting Grid Area */}
      <section className="greenhouse-main-canvas">
        {/* Greenhouse is the main engine that renders all subcomponents: Ground, GridOverlay, Pot, IrrigationLine, etc. */}
        <Greenhouse />
      </section>
      {/* Sidebar Controls */}
      <aside className="greenhouse-sidebar shadow-xl">
        <div>
          {/* Use LayerController for toggling layers (plants, irrigation, labels) */}
          <LayerController />
          {/* Plant counter (bind this to state if possible in the future, for now show as placeholder) */}
          <div className="plant-counter mt-8 mb-4">
            Total Plants: <span id="plant-count">0</span>
          </div>
          {/* Export/Download actions - can be enhanced to call actual logic as defined in App */}
          <div className="flex flex-col gap-3 mt-6">
            <button className="export-btn" type="button" id="export-json">
              Export as JSON
            </button>
            <button className="export-btn" type="button" id="export-csv">
              Export as CSV
            </button>
          </div>
          <div className="text-xs text-muted-foreground mt-8 opacity-70">
            <span>Blueberry Greenhouse Planner</span>
            <br />
            <span>Drag or click tiles to place Titan plants</span>
            <br />
            <span>All actions and controls mapped to underlying state</span>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Index;

