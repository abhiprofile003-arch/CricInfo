// src/App.jsx
import Header from "./components/Header.jsx";
import LiveMatches from "./components/LiveMatches.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="app-root">
      <Header />
      <main className="main-content">
        <LiveMatches />
      </main>
      <Footer />
    </div>
  );
}

export default App;

