import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import PortfolioForm from "./components/PortfolioForm";
import PortfolioPreview from "./components/PortfolioPreview";
import PortfolioList from "./components/PortfolioList";

const App = () => {
  const [portfolios, setPortfolios] = useState([]);
  const [formDraft, setFormDraft] = useState(null);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPortfolios = async () => {
    try {
      const res = await axios.get("/api/portfolios");
      setPortfolios(res.data);
    } catch (err) {
      console.error("Error loading portfolios:", err);
    }
  };

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const handleSave = async (payload) => {
    try {
      setLoading(true);

      if (selected) {
        await axios.put(`/api/portfolios/${selected._id}`, payload);
      } else {
        await axios.post("/api/portfolios", payload);
      }

      setSelected(null);
      setFormDraft(null);

      await fetchPortfolios();
    } catch (err) {
      console.error("Error saving portfolio:", err);
      alert("Something went wrong while saving. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this portfolio?")) return;

    try {
      await axios.delete(`/api/portfolios/${id}`);

      if (selected && selected._id === id) {
        setSelected(null);
        setFormDraft(null);
      }

      await fetchPortfolios();
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  const previewData = formDraft || selected;

  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-layout">
        <section>
          <PortfolioForm
            selected={selected}
            onChange={setFormDraft}
            onSave={handleSave}
            onClear={() => {
              setSelected(null);
              setFormDraft(null);
            }}
          />

          <PortfolioList
            items={portfolios}
            onSelect={(p) => {
              setSelected(p);
              setFormDraft(p);
            }}
            onDelete={handleDelete}
          />

          {loading && (
            <div style={{ marginTop: 10, fontSize: 12, color: "#9ca3af" }}>
              Saving...
            </div>
          )}
        </section>

        <section>
          <PortfolioPreview data={previewData} />
        </section>
      </main>
    </div>
  );
};

export default App;
