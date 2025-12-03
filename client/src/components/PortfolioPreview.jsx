import React from "react";

const PortfolioPreview = ({ data }) => {
  if (!data) {
    return (
      <div className="card">
        <div className="card-title">Preview</div>
        <div className="card-subtitle">
          Start filling the form to see a live preview.
        </div>
      </div>
    );
  }

  const { name, title, about, skills, projects, socialLinks, profilePhoto } = data;

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Portfolio Preview</div>
          <div className="card-subtitle">How your portfolio looks</div>
        </div>
      </div>

      {data._id && (
        <button
          onClick={() =>
            window.open(`http://localhost:5000/api/pdf/${data._id}`, "_blank")
          }
          style={{
            marginTop: 12,
            marginBottom: 12,
            padding: "10px 18px",
            backgroundColor: "#1e293b",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 14,
            fontWeight: "bold",
            width: "fit-content",
          }}
        >
          📄 Download Premium PDF
        </button>
      )}

      <div className="preview-wrapper">
        <div className="preview-header">

          {profilePhoto && (
            <img
              src={profilePhoto}
              alt="Profile"
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                objectFit: "cover",
                border: "4px solid #1e293b",
                marginBottom: 10
              }}
            />
          )}

          <div className="preview-name">{name?.trim() || "Your Name"}</div>

          <div className="preview-title">
            {title?.trim() || "Your Role (e.g. Full Stack Developer)"}
          </div>
        </div>

        <div className="preview-body">

          <section>
            <div className="preview-section-title">About</div>

            <p
              style={{
                fontSize: 13,
                marginTop: 4,
                lineHeight: "1.6",
                whiteSpace: "pre-line",
                color: "#475569"
              }}
            >
              {about?.trim() || "Write a short introduction about yourself..."}
            </p>
          </section>

          <section>
            <div className="preview-section-title">Skills</div>

            <div className="preview-chips">
              {(skills && skills.length > 0 ? skills : ["JavaScript", "React", "Node.js"]).map(
                (s, index) => (
                  <span key={index} className="preview-chip">
                    {s}
                  </span>
                )
              )}
            </div>
          </section>

          <section>
            <div className="preview-section-title">Projects</div>

            {projects && projects.length > 0 ? (
              projects.map((p, i) => (
                <div key={i} className="preview-project">
                  <div className="preview-project-title">{p.title}</div>

                  <p
                    style={{
                      fontSize: 12,
                      marginTop: 4,
                      lineHeight: "1.5",
                      whiteSpace: "pre-line",
                      color: "#4b5563"
                    }}
                  >
                    {p.description}
                  </p>

                  <div className="preview-project-meta">
                    {p.techStack && p.techStack.join(" • ")}
                  </div>

                  {p.link && (
                    <div className="preview-links">
                      <a
                        className="preview-link"
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Project →
                      </a>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div style={{ fontSize: 13, color: "#9ca3af", marginTop: 6 }}>
                Add at least 1–2 projects.
              </div>
            )}
          </section>

          <section>
            <div className="preview-section-title">Links</div>
            <div className="preview-links">
              {socialLinks?.github && (
                <a className="preview-link" href={socialLinks.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}

              {socialLinks?.linkedin && (
                <a className="preview-link" href={socialLinks.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              )}

              {socialLinks?.website && (
                <a className="preview-link" href={socialLinks.website} target="_blank" rel="noreferrer">
                  Website
                </a>
              )}

              {!socialLinks?.github && !socialLinks?.linkedin && !socialLinks?.website && (
                <span style={{ fontSize: 13, color: "#9ca3af" }}>Add links to appear here.</span>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPreview;