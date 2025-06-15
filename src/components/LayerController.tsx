
import React from "react";

/**
 * Placeholder LayerController component.
 * Replace this stub with toggles for plants, irrigation, and labels.
 */
const LayerController: React.FC = () => {
  return (
    <div className="p-4 border rounded bg-white">
      <div className="font-semibold mb-2">Layer Controls:</div>
      <div className="flex flex-col gap-2">
        <label>
          <input type="checkbox" defaultChecked disabled /> Plants
        </label>
        <label>
          <input type="checkbox" defaultChecked disabled /> Irrigation
        </label>
        <label>
          <input type="checkbox" defaultChecked disabled /> Labels
        </label>
      </div>
    </div>
  );
};

export default LayerController;
