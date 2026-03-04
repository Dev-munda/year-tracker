import YearTracker from "./components/YearTracker";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
          365 Day Year Tracker
        </h1>

        <YearTracker />
      </div>
    </div>
  );
}

export default App;