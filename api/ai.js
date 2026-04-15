export default async function handler(req, res) {
  try {
    const { habits } = req.body || {};

    if (!habits) {
      return res.status(400).json({
        error: "No habits provided"
      });
    }

    // Simple “AI-style” logic (no OpenAI needed)
    const tips = [
      "Focus on consistency — even small daily habits matter.",
      "Try improving one habit at a time instead of all at once.",
      "Tracking your habits daily increases success rate.",
      "Break big goals into small, manageable steps.",
      "Stay consistent — motivation comes after discipline."
    ];

    const categories = {
      Health: [],
      Productivity: [],
      Wellness: []
    };

    // Simple categorization logic
    habits.forEach((h, index) => {
      if (index % 3 === 0) categories.Health.push(h);
      else if (index % 3 === 1) categories.Productivity.push(h);
      else categories.Wellness.push(h);
    });

    const randomTip = tips[Math.floor(Math.random() * tips.length)];

    return res.status(200).json({
      feedback: `
🧠 Habit Coach Analysis

You have ${habits.length} habits.

📊 Categorization:
- Health: ${categories.Health.join(", ") || "None"}
- Productivity: ${categories.Productivity.join(", ") || "None"}
- Wellness: ${categories.Wellness.join(", ") || "None"}

💡 Advice:
${randomTip}
      `
    });

  } catch (err) {
    console.error("AI ERROR:", err);
    return res.status(500).json({
      error: "Server error"
    });
  }
}