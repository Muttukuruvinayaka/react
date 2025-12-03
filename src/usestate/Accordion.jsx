import React, { useState } from "react";

 function Accordion() {
  const sections = [
    { title: "Section 1", content: "This is the content of section 1." },
    { title: "Section 2", content: "This is the content of section 2." },
    { title: "Section 3", content: "This is the content of section 3." },
  ];

  const [openSections, setOpenSections] = useState(
    Array(sections.length).fill(false)
  );

  const toggleSection = (index) => {
    setOpenSections((prev) =>
      prev.map((isOpen, i) => (i === index ? !isOpen : isOpen))
    );
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h2>📂 Accordion Example</h2>

      {sections.map((section, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            marginBottom: 10,
            borderRadius: 5,
          }}
        >
          <button
            onClick={() => toggleSection(index)}
            style={{
              width: "100%",
              textAlign: "left",
              padding: "10px",
              fontWeight: "bold",
              background: "#f7f7f7",
              cursor: "pointer",
              border: "none",
            }}
          >
            {section.title} {openSections[index] ? "▲" : "▼"}
          </button>

          {openSections[index] && (
            <div style={{ padding: "10px", background: "#fafafa" }}>
              {section.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Accordion
