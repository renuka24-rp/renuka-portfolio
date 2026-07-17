import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="pt-20">
        <section
          id="home"
          className="flex min-h-screen items-center justify-center"
        >
          <h1 className="text-6xl font-bold text-cyan-400">
            Hero Section
          </h1>
        </section>
      </main>
    </div>
  );
}

export default App;