import React, { useState, useEffect } from "react";

function YearTracker() {
  const totalDays = 365;

  const today = new Date();
  const year = today.getFullYear();
  const startOfYear = new Date(year, 0, 1);

  const daysPassed = Math.floor(
    (today - startOfYear) / (1000 * 60 * 60 * 24)
  );

  const percentage = Math.floor((daysPassed / totalDays) * 100);
  const remainingDays = totalDays - daysPassed;

  const days = Array.from({ length: totalDays }, (_, i) => i);

  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  const weekDays = ["Mon", "", "Wed", "", "Fri", "", ""];

  const [activity, setActivity] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("yearActivity");
    if (saved) setActivity(JSON.parse(saved));
  }, []);

  const handleClick = (day) => {
    const level = activity[day] ? (activity[day] + 1) % 4 : 1;

    const updated = {
      ...activity,
      [day]: level
    };

    setActivity(updated);
    localStorage.setItem("yearActivity", JSON.stringify(updated));
  };

  const getColor = (day) => {
    if (day > daysPassed) return "#334155";
    if (day === daysPassed) return "#facc15";

    const level = activity[day] || 1;

    const colors = [
      "#22c55e",
      "#16a34a",
      "#15803d",
      "#14532d"
    ];

    return colors[level - 1];
  };

  const getDate = (day) => {
    const d = new Date(year, 0, day + 1);
    return d.toDateString();
  };

  return (
    <div>

      <h2 style={{ marginTop: "20px" }}>Year Heatmap</h2>

      <p>Day {daysPassed + 1} / 365</p>

      <p style={{ opacity: 0.7 }}>
        You still have {remainingDays} days left this year
      </p>

      {/* Progress bar */}

      <div
        style={{
          width: "340px",
          height: "16px",
          background: "#1f2937",
          borderRadius: "20px",
          margin: "20px auto",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            background: "#22c55e",
            transition: "width 0.4s ease"
          }}
        />
      </div>

      <p style={{ marginBottom: "30px", opacity: 0.8 }}>
        {percentage}% of the year completed
      </p>

      {/* Month labels */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          maxWidth: "560px",
          margin: "0 auto 10px",
          fontSize: "12px",
          opacity: 0.7
        }}
      >
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>

        {/* Weekday labels */}

        <div
          style={{
            display: "grid",
            gridTemplateRows: "repeat(7, 16px)",
            gap: "6px",
            marginRight: "10px",
            fontSize: "12px",
            opacity: 0.6
          }}
        >
          {weekDays.map((d, i) => (
            <div key={i}>{d}</div>
          ))}
        </div>

        {/* Heatmap grid */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(28, 16px)",
            gap: "6px"
          }}
        >
          {days.map((day) => (
            <div
              key={day}
              title={getDate(day)}
              onClick={() => handleClick(day)}
              style={{
                width: "16px",
                height: "16px",
                background: getColor(day),
                borderRadius: "4px",
                cursor: "pointer",
                transition: "transform 0.15s ease"
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.25)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            />
          ))}
        </div>

      </div>

    </div>
  );
}

export default YearTracker;