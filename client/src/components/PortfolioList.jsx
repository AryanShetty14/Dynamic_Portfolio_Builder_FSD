import React from "react";

const PortfolioList = ({ items, onSelect, onDelete }) => {
  return (
    <div className="card" style={{ marginTop: 16 }}>
      <div className="card-header">
        <div>
          <div className="card-title">Saved Portfolios</div>
          <div className="card-subtitle">
            Click any portfolio to load it into the editor.
          </div>
        </div>
      </div>

      <div>
        {items.length === 0 ? (
          <div style={{ fontSize: 13, color: "#9ca3af" }}>
            No portfolios saved yet. Create one using the form above.
          </div>
        ) : (
          items.map((p) => (
            <div key={p._id} className="list-item">
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                <div className="list-meta">
                  {p.title} • {p.email}
                </div>
              </div>

              <div className="button-row" style={{ marginTop: 0 }}>
                <button
                  className="btn btn-outline"
                  onClick={() => onSelect(p)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => onDelete(p._id)}
                >
                  Delete
                </button>

                {/* FIXED PDF ROUTE */}
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    window.open(
                      `http://localhost:5000/api/pdf/${p._id}`,
                      "_blank"
                    )
                  }
                >
                  Download PDF
                </button>
                {/* END FIX */}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PortfolioList;
