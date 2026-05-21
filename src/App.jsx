import { useState } from "react";

const workoutMeals = [
  { time: "7:00 AM", name: "Subah Uthte Hi", emoji: "🌅", items: ["1 Glass Garam Doodh + 2 Tbsp Shahad", "2 Kela", "4 Anday Uble"], kcal: 680, protein: 36, tip: "Workout se pehle energy chahiye" },
  { time: "10:00 AM", name: "Mid Morning", emoji: "⚡", items: ["3 Roti (Desi Ghee lagay)", "1 Bowl Daal Mash", "1 Glass Lassi"], kcal: 720, protein: 28, tip: "Ghee se mat daro — bulk mein fat friend hai" },
  { time: "1:00 PM", name: "Dopahar — Main Meal", emoji: "🍗", items: ["350g Chicken Karahi", "2 Bowl Chawal", "1 Bowl Dahi", "2 Roti"], kcal: 1050, protein: 65, tip: "Din ka sab se bara meal — skip karna bilkul mana hai" },
  { time: "4:30 PM", name: "Pre-Workout", emoji: "🥊", items: ["4 Bread Slice + Makhan", "2 Kela", "1 Glass Doodh"], kcal: 580, protein: 18, tip: "Training se 1 ghanta pehle kha lo" },
  { time: "7:30 PM", name: "Post-Workout", emoji: "💪", items: ["5 Anday Full", "3 Roti (Ghee)", "1 Bowl Daal"], kcal: 780, protein: 52, tip: "Workout ke 45 min andar khaana MUST hai" },
  { time: "10:30 PM", name: "Sone Se Pehle", emoji: "🌙", items: ["1 Glass Doodh", "5 Akhrot", "3 Khajoor"], kcal: 380, protein: 14, tip: "Neend mein muscle banti hai" },
];

const restMeals = [
  { time: "8:00 AM", name: "Nashta", emoji: "☀️", items: ["4 Anday Half Fry", "2 Roti", "1 Glass Lassi", "1 Kela"], kcal: 620, protein: 34, tip: "Rest day mein bhi nashta strong" },
  { time: "11:00 AM", name: "Mid Morning", emoji: "🥜", items: ["1 Bowl Chana Boiled", "1 Glass Doodh", "2 Bread Makhan"], kcal: 480, protein: 22, tip: "Chana sabse sasta protein hai" },
  { time: "2:00 PM", name: "Dopahar", emoji: "🍚", items: ["300g Chicken Salan", "2 Bowl Chawal", "1 Bowl Daal"], kcal: 880, protein: 55, tip: "Rest day mein thoda kam" },
  { time: "5:00 PM", name: "Sham", emoji: "🍌", items: ["2 Kela + 4 Tbsp Mungphali", "1 Glass Doodh"], kcal: 420, protein: 16, tip: "Easy calorie boost" },
  { time: "8:00 PM", name: "Raat", emoji: "🌙", items: ["4 Anday ya 250g Chicken", "2 Roti", "1 Bowl Dahi"], kcal: 650, protein: 45, tip: "Dinner heavy rakhna hai" },
  { time: "11:00 PM", name: "Sone Se Pehle", emoji: "💤", items: ["1 Glass Doodh + Shahad", "4 Akhrot"], kcal: 290, protein: 10, tip: "7-8 ghante neend zaruri" },
];

export default function App() {
  const [view, setView] = useState("workout");
  const [tab, setTab] = useState("meals");
  const meals = view === "workout" ? workoutMeals : restMeals;
  const totalKcal = meals.reduce((a, m) => a + m.kcal, 0);
  const totalProtein = meals.reduce((a, m) => a + m.protein, 0);

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#f5f5f5", fontFamily: "Segoe UI, sans-serif", padding: "20px 16px" }}>
      <div style={{ background: "linear-gradient(135deg, #1a1a1a, #2a1500)", borderRadius: "16px", padding: "20px", marginBottom: "20px", border: "1px solid #ff6b0033" }}>
        <div style={{ fontSize: "11px", color: "#ff6b00", fontWeight: 700, letterSpacing: "2px", marginBottom: "6px" }}>BULK MODE ACTIVATED</div>
        <h1 style={{ margin: "0 0 4px", fontSize: "20px", fontWeight: 900 }}>Ahmad ka Bulk Diet Plan 💪</h1>
        <p style={{ margin: "0 0 14px", color: "#888", fontSize: "12px" }}>53 kg → 68-72 kg • 7 Months • Kickboxing + Basic Training</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
          {[{ l: "Workout Days", v: "~3,200", u: "kcal", c: "#ff6b00" }, { l: "Rest Days", v: "~2,340", u: "kcal", c: "#3b82f6" }, { l: "Protein Target", v: "150g+", u: "daily", c: "#22c55e" }].map(s => (
            <div key={s.l} style={{ background: "#111", borderRadius: "10px", padding: "10px", textAlign: "center", border: `1px solid ${s.c}33` }}>
              <div style={{ fontSize: "9px", color: "#666", marginBottom: "2px" }}>{s.l}</div>
              <div style={{ fontWeight: 800, color: s.c, fontSize: "16px" }}>{s.v}</div>
              <div style={{ fontSize: "9px", color: "#555" }}>{s.u}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        {[{ key: "workout", label: "🥊 Workout Day", color: "#ff6b00" }, { key: "rest", label: "😴 Rest Day", color: "#3b82f6" }].map(b => (
          <button key={b.key} onClick={() => setView(b.key)} style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "none", cursor: "pointer", fontWeight: 700, fontSize: "13px", background: view === b.key ? b.color : "#1a1a1a", color: view === b.key ? "#fff" : "#555" }}>
            {b.label}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "16px" }}>
        <div style={{ background: "#1a1a1a", borderRadius: "10px", padding: "12px" }}>
          <div style={{ fontSize: "10px", color: "#666" }}>Total Calories</div>
          <div style={{ fontWeight: 800, fontSize: "22px", color: view === "workout" ? "#ff6b00" : "#3b82f6" }}>{totalKcal}</div>
        </div>
        <div style={{ background: "#1a1a1a", borderRadius: "10px", padding: "12px" }}>
          <div style={{ fontSize: "10px", color: "#666" }}>Total Protein</div>
          <div style={{ fontWeight: 800, fontSize: "22px", color: "#22c55e" }}>{totalProtein}g</div>
        </div>
      </div>

      {meals.map((meal, i) => (
        <div key={i} style={{ background: "#111", borderRadius: "12px", padding: "14px", marginBottom: "10px", borderLeft: `3px solid ${view === "workout" ? "#ff6b00" : "#3b82f6"}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
            <div>
              <span style={{ fontSize: "16px", marginRight: "6px" }}>{meal.emoji}</span>
              <span style={{ fontWeight: 700 }}>{meal.name}</span>
              <div style={{ fontSize: "10px", color: view === "workout" ? "#ff6b00" : "#3b82f6" }}>{meal.time}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 800, color: view === "workout" ? "#ff6b00" : "#3b82f6" }}>{meal.kcal} kcal</div>
              <div style={{ fontSize: "10px", color: "#555" }}>{meal.protein}g protein</div>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "8px" }}>
            {meal.items.map((item, j) => (
              <span key={j} style={{ background: "#1a1a1a", color: "#aaa", fontSize: "11px", padding: "3px 10px", borderRadius: "20px", border: "1px solid #2a2a2a" }}>{item}</span>
            ))}
          </div>
          <div style={{ fontSize: "11px", color: "#666", fontStyle: "italic" }}>💡 {meal.tip}</div>
        </div>
      ))}
    </div>
  );
}