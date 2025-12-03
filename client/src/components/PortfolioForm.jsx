import React, { useState, useEffect } from "react";

const emptyPortfolio = {
  name: "",
  email: "",
  title: "",
  about: "",
  skills: [],
  skillInput: "",
  projects: [],
  projectDraft: { title: "", description: "", link: "", techStack: "" },
  socialLinks: { github: "", linkedin: "", website: "" },
  profilePhoto: ""
};

const PortfolioForm = ({ selected, onChange, onSave, onClear }) => {
  const [state, setState] = useState(emptyPortfolio);

  useEffect(() => {
    if (selected) {
      setState({
        ...emptyPortfolio,
        ...selected,
        skillInput: "",
        projectDraft: { title: "", description: "", link: "", techStack: "" }
      });
    } else {
      setState(emptyPortfolio);
    }
  }, [selected]);

  const updateField = (field, value) => {
    const updated = { ...state, [field]: value };
    setState(updated);
    onChange && onChange(updated);
  };

  const updateSocial = (field, value) => {
    const updated = {
      ...state,
      socialLinks: { ...state.socialLinks, [field]: value }
    };
    setState(updated);
    onChange && onChange(updated);
  };

 
  const addSkill = () => {
    const skill = state.skillInput.trim();
    if (!skill || state.skills.includes(skill)) return;

    const updated = {
      ...state,
      skills: [...state.skills, skill],
      skillInput: ""
    };

    setState(updated);
    onChange(updated);
  };

  const removeSkill = (skill) => {
    const updatedSkills = state.skills.filter((s) => s !== skill);
    const updated = { ...state, skills: updatedSkills };
    setState(updated);
    onChange(updated);
  };

  
  const updateProjectDraft = (field, value) => {
    setState({
      ...state,
      projectDraft: { ...state.projectDraft, [field]: value }
    });
  };

  const addProject = () => {
    const p = state.projectDraft;
    if (!p.title.trim()) return;

    const techStack = p.techStack
      ? p.techStack.split(",").map((t) => t.trim())
      : [];

    const newProj = {
      title: p.title,
      description: p.description,
      link: p.link,
      techStack
    };

    const updated = {
      ...state,
      projects: [...state.projects, newProj],
      projectDraft: { title: "", description: "", link: "", techStack: "" }
    };

    setState(updated);
    onChange(updated);
  };

  const removeProject = (index) => {
    const updatedProjects = [...state.projects];
    updatedProjects.splice(index, 1);

    const updated = { ...state, projects: updatedProjects };
    setState(updated);
    onChange(updated);
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      name: state.name,
      email: state.email,
      title: state.title,
      about: state.about,
      skills: state.skills,
      projects: state.projects,
      socialLinks: state.socialLinks,
      profilePhoto: state.profilePhoto
    };

    onSave(payload);
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">
            {selected ? "Edit Portfolio" : "Create New Portfolio"}
          </div>
          <div className="card-subtitle">
            Fill in the details and preview on the right.
          </div>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        
       
        <div>
          <div className="label">Name</div>
          <input
            className="input"
            value={state.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Your full name"
          />
        </div>

        
        <div>
          <div className="label">Email</div>
          <input
            className="input"
            value={state.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@example.com"
          />
        </div>

       
        <div>
          <div className="label">Title</div>
          <input
            className="input"
            value={state.title}
            onChange={(e) => updateField("title", e.target.value)}
            placeholder="Data Analyst / Full Stack Developer"
          />
        </div>

       
        <div>
          <div className="label">About</div>
          <textarea
            className="textarea"
            value={state.about}
            onChange={(e) => updateField("about", e.target.value)}
            placeholder="Short introduction about yourself..."
          />
        </div>

        
        <div>
          <div className="label">Profile Photo</div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              const reader = new FileReader();
              reader.onloadend = () => {
                const updated = { ...state, profilePhoto: reader.result };
                setState(updated);
                onChange && onChange(updated);
              };
              if (file) reader.readAsDataURL(file);
            }}
          />
        </div>

        
        <div>
          <div className="label">Skills</div>

          
          <select
            className="input"
            onChange={(e) => {
              const skill = e.target.value;
              if (skill && !state.skills.includes(skill)) {
                const updated = {
                  ...state,
                  skills: [...state.skills, skill]
                };
                setState(updated);
                onChange && onChange(updated);
              }
            }}
          >
            <option value="">Select a skill</option>
            <option>JavaScript</option>
            <option>React</option>
            <option>Node.js</option>
            <option>Express.js</option>
            <option>MongoDB</option>
            <option>SQL</option>
            <option>Python</option>
            <option>Java</option>
            <option>C++</option>
            <option>HTML</option>
            <option>CSS</option>
            <option>Tailwind CSS</option>
            <option>Git</option>
            <option>Figma</option>
          </select>

         
          <div className="chip-input" style={{ marginTop: 8 }}>
            {state.skills.map((skill) => (
              <span key={skill} className="chip">
                {skill}
                <button type="button" onClick={() => removeSkill(skill)}>
                  ✕
                </button>
              </span>
            ))}

            <input
              value={state.skillInput}
              onChange={(e) =>
                setState({ ...state, skillInput: e.target.value })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkill();
                }
              }}
              placeholder="Type custom skill & Enter"
            />
          </div>
        </div>

        
        <div>
          <div className="label">Add Project</div>

          <input
            className="input"
            value={state.projectDraft.title}
            onChange={(e) => updateProjectDraft("title", e.target.value)}
            placeholder="Project title"
          />

          <textarea
            className="textarea"
            value={state.projectDraft.description}
            onChange={(e) => updateProjectDraft("description", e.target.value)}
            placeholder="Short description"
          />

          <input
            className="input"
            value={state.projectDraft.link}
            onChange={(e) => updateProjectDraft("link", e.target.value)}
            placeholder="Project link"
          />

          <input
            className="input"
            value={state.projectDraft.techStack}
            onChange={(e) => updateProjectDraft("techStack", e.target.value)}
            placeholder="Tech stack (comma separated)"
          />

          <button
            type="button"
            className="btn btn-outline"
            onClick={addProject}
          >
            + Add Project
          </button>
        </div>

        
        {state.projects.length > 0 && (
          <div>
            <div className="label">Projects Added</div>
            {state.projects.map((p, i) => (
              <div key={i} className="preview-project">
                <div className="preview-project-title">{p.title}</div>
                <div className="preview-project-desc">{p.description}</div>
                <div className="preview-project-meta">
                  {p.techStack.join(" • ")}
                </div>

                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => removeProject(i)}
                  style={{ marginTop: 6 }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        
        <div>
          <div className="label">GitHub</div>
          <input
            className="input"
            value={state.socialLinks.github}
            onChange={(e) => updateSocial("github", e.target.value)}
            placeholder="https://github.com/username"
          />
        </div>

        <div>
          <div className="label">LinkedIn</div>
          <input
            className="input"
            value={state.socialLinks.linkedin}
            onChange={(e) => updateSocial("linkedin", e.target.value)}
            placeholder="https://linkedin.com/in/username"
          />
        </div>

        <div>
          <div className="label">Personal Website</div>
          <input
            className="input"
            value={state.socialLinks.website}
            onChange={(e) => updateSocial("website", e.target.value)}
            placeholder="https://yourportfolio.com"
          />
        </div>

        
        <div className="button-row">
          <button className="btn btn-primary" type="submit">
            {selected ? "Update Portfolio" : "Save Portfolio"}
          </button>

          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setState(emptyPortfolio);
              onClear && onClear();
            }}
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
};

export default PortfolioForm;
