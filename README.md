
# 🫐 Blueberry Greenhouse Planner

A fully defined layout system for planning a 10×20 meter greenhouse using Titan and Biloxi blueberry plants.  
Built in React, styled for Lovable, and compatible with Base44 structured export.

## 📐 Features

- Coordinate-based 10×20 grid (A–J, 1–20)
- Titan/Biloxi plant components (`<Pot />`)
- Irrigation lines per row (`<IrrigationLine />`)
- Layer control (`<LayerController />`)
- Grid + label rendering (`<GridOverlay />`)
- JSON & CSV export
- Responsive layout (mobile-friendly, desktop-first)
- Lovable-compliant structure with reusable components only

## 📁 Structure

```
src/
├── App.tsx
├── main.tsx
├── components/
│   ├── Greenhouse.tsx
│   ├── GridOverlay.tsx
│   ├── Pot.tsx
│   ├── IrrigationLine.tsx
│   └── LayerController.tsx
public/
├── sprites/
│   └── (plant and tile icons)
├── index.html
data/
├── blueberry_grid_138.json
```

## 🎨 Lovable Integration

💡 Built visually in Lovable using only the provided components.

- 📄 Prompt: [`LOVABLE_BINDING_PROMPT.md`](./LOVABLE_BINDING_PROMPT.md)  
- ✅ Response: [`LOVABLE_RESPONSE.md`](./LOVABLE_RESPONSE.md)  
- 🔗 [Live Design on Lovable](https://lovable.dev/projects/533adb25-e4b6-45f9-80d1-ab3137a857a0?messageId=aimsg_01jxt30ar2fh48dzmn9ze3e0xe)

## 🛠 Run Locally

```bash
npm install
npm run dev
```

## 📄 License

MIT – use freely, fork, adapt, and grow 🌱
