
הפרומפט ששלחת ל־Lovable במדויק – כולל דרישה להשתמש ברכיבים הקיימים בלבד:

---

## 🎯 Lovable Prompt – Design with Bound React Components

```
💡 Build a UI for the Blueberry Greenhouse Planner by visually designing the layout, but **use only the components already defined in the uploaded codebase**.

📦 Code context:
All components and structure are included in the GitHub repo.
The directory is organized into:
- `/src/components/` – All React components (Grid, Pot, Irrigation, Layers, etc.)
- `/public/sprites/` – Visual sprite assets (plants, grid tiles, irrigation pipes)
- `/data/` – Layout data (e.g., `blueberry_grid_138.json`)

🧩 Use these actual components:

1. `<GridOverlay />`
   - Renders 10×20 coordinate grid (A–J, 1–20)
   - Adds label text to each tile

2. `<Pot />`
   - Represents a single blueberry plant (Titan/Biloxi)
   - Props: `type`, `x`, `z`, `coordinate`
   - Styled visually using `.pot-titan`, `.pot-biloxi`

3. `<IrrigationLine />`
   - Represents horizontal irrigation per row
   - Props: `x1`, `z1`, `x2`, `z2`, `coordinateSpan`
   - Layer toggleable

4. `<Ground />`
   - Grid base rendering

5. `<LayerController />`
   - UI sidebar to toggle layers (plants, irrigation, labels)

6. `<Greenhouse />`
   - Main layout engine – combines and renders all components

7. `<App.tsx>`
   - Root logic – handles layout state, counters, routing
```

---

🎛 Functional Behavior:

* Users can **click or drag** on tiles to place/remove Titan plants.
* A counter displays: `Total Plants: [number]`
* Layer toggles: Show/Hide irrigation, grid, labels
* All elements are stored in `state.plants[]` and `state.pipes[]`
* Exports: JSON (full object) + CSV (`id,type,coordinate,x,z`)
* All placements respect boundaries and constraints:

  * Must be inside grid (0–19, 0–9)
  * One plant per coordinate
  * Valid coordinate IDs: A1–J20

---

🎨 Style Foundation:

* Grid tiles: 64×64px (1m), with dashed border
* Font: 'Segoe UI', sans-serif
* Titan plant: green square with rounded edges
* Optional Biloxi plant: light green variation
* Background: gradient from teal to pale green
* Tooltip on plant hover (e.g., “Titan B7”)
* Viewport: full-screen canvas (`#root { width: 100vw; height: 100vh; }`)

---

🧠 Important:

* **Do not design new components** – only use those from the codebase.
* Layout should reflect real logic and structure already implemented.
* Responsive behavior must follow the structure of `main.tsx` and `index.html`.

✅ Objective:
Generate an interface mockup that Lovable can bind directly to the uploaded code components with minimal refactoring. The result should match the code structure in GitHub and preserve all naming, layout, and visual conventions.

```
