
import React, { useState } from "react";
import GridOverlay from "./GridOverlay";
import Pot from "./Pot";

type Plant = {
  id: string;
  type: "titan" | "biloxi";
  x: number;
  z: number;
  coordinate: string;
};

const Greenhouse: React.FC = () => {
  const [plants, setPlants] = useState<Plant[]>([]);

  const handleTileClick = (x: number, z: number) => {
    const coord = `${String.fromCharCode(65 + z)}${x + 1}`;
    const exists = plants.find((p) => p.coordinate === coord);
    if (exists) {
      setPlants((prev) => prev.filter((p) => p.coordinate !== coord));
    } else {
      const type: "titan" | "biloxi" = z % 2 === 0 ? "titan" : "biloxi";
      setPlants((prev) => [
        ...prev,
        {
          id: `plant-${x}-${z}`,
          type,
          x,
          z,
          coordinate: coord,
        },
      ]);
    }
  };

  const gridTiles = [];
  for (let z = 0; z < 10; z++) {
    for (let x = 0; x < 20; x++) {
      gridTiles.push(
        <div
          key={`tile-${x}-${z}`}
          className="absolute grid-tile flex items-center justify-center text-[10px] cursor-pointer select-none"
          onClick={() => handleTileClick(x, z)}
          style={{
            left: x * 34,
            top: z * 34,
            width: 32,
            height: 32,
            backgroundColor: "#f5fef9",
            border: "1px dashed #8ae0c3",
            zIndex: 1,
            userSelect: "none",
          }}
        >
          {String.fromCharCode(65 + z)}
          {x + 1}
        </div>
      );
    }
  }

  return (
    <div
      style={{
        position: "relative",
        width: 700,
        height: 380,
        background: "linear-gradient(to bottom right, #e6fffa, #38b2ac)",
        overflow: "hidden",
      }}
    >
      {/* גריד (עם ריבואי קואורדינטה) */}
      {gridTiles}

      {/* שיחים על גבי הרשת */}
      {plants.map((plant) => (
        <Pot
          key={plant.id}
          type={plant.type}
          x={plant.x}
          z={plant.z}
          coordinate={plant.coordinate}
        />
      ))}

      {/* שכבת מידע וכותרות */}
      <GridOverlay />
    </div>
  );
};

export default Greenhouse;
