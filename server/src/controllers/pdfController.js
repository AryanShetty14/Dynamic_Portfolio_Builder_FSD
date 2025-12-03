const PDFDocument = require("pdfkit");
const Portfolio = require("../models/Portfolio");

const generatePDF = async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);
    if (!portfolio) return res.status(404).send("Portfolio not found");

    const doc = new PDFDocument({ size: "A4", margin: 50 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=portfolio.pdf");

    doc.pipe(res);

    // ========= HEADER (Black + Gold Bar) =========
    doc.rect(0, 0, 600, 130).fill("#000000");

    doc
      .fill("#ffffff")
      .font("Helvetica-Bold")
      .fontSize(28)
      .text(portfolio.name, 50, 40);

    doc
      .fill("#d4af37")
      .font("Helvetica")
      .fontSize(15)
      .text(portfolio.title, 50, 80);

    // PROFILE PHOTO (Circular)
    if (portfolio.profilePhoto) {
  const imgBuffer = Buffer.from(
    portfolio.profilePhoto.split(",")[1],
    "base64"
  );

  const imgSize = 90; // Perfect circle size

  doc.save();
  doc.circle(500, 80, imgSize / 2).clip(); // circle mask
  doc.image(imgBuffer, 500 - imgSize / 2, 80 - imgSize / 2, {
    width: imgSize,
    height: imgSize
  });
  doc.restore();
}


    // SPACE AFTER HEADER
    doc.moveDown(5);

    // ========= SECTION TITLE STYLE =========
    const sectionTitle = (t) => {
      doc
        .fill("#000000")
        .font("Helvetica-Bold")
        .fontSize(18)
        .text(t, { underline: true });
      doc.moveDown(0.6);
    };

    // ========= ABOUT =========
    sectionTitle("About");
    doc
      .fontSize(12)
  .fillColor("#333")
  .text(portfolio.about, {
    width: 500,       // Add a fixed width so lines wrap evenly
    align: "justify", // Better paragraph shape
    lineGap: 4        // Spacing between lines
  });
    doc.moveDown();

    // Divider (Gold)
    doc
      .strokeColor("#d4af37")
      .lineWidth(2)
      .moveTo(50, doc.y)
      .lineTo(550, doc.y)
      .stroke();

    doc.moveDown();

    // ========= SKILLS =========
    sectionTitle("Skills");
    doc
      .fontSize(11)
      .fillColor("#000000")
      .text(
        portfolio.skills.length > 0
          ? portfolio.skills.join("  •  ")
          : "No skills added.",
        { lineGap: 3 }
      );
    doc.moveDown();

    doc
      .strokeColor("#d4af37")
      .lineWidth(2)
      .moveTo(50, doc.y)
      .lineTo(550, doc.y)
      .stroke();

    doc.moveDown();

    // ========= PROJECTS =========
    sectionTitle("Projects");
    if (portfolio.projects.length > 0) {
      portfolio.projects.forEach((p, i) => {
        doc
          .fontSize(14)
          .font("Helvetica-Bold")
          .fillColor("#000")
          .text(`${i + 1}. ${p.title}`);

        doc
          .fontSize(11)
          .font("Helvetica")
          .fillColor("#444")
          .text(p.description || "", {
            align: "justify",
            lineGap: 3,
          });

        doc
          .fontSize(11)
          .fillColor("#000")
          .text(`Tech Stack: ${p.techStack?.join(", ") || "None"}`);

        if (p.link) {
          doc
            .fillColor("blue")
            .text(`View Project: ${p.link}`, {
              link: p.link,
              underline: true,
            });
        }

        doc.fillColor("#000").moveDown();
      });
    } else {
      doc.fontSize(12).fillColor("#333333").text("No projects added.");
    }

    doc.moveDown();

    doc
      .strokeColor("#d4af37")
      .lineWidth(2)
      .moveTo(50, doc.y)
      .lineTo(550, doc.y)
      .stroke();

    doc.moveDown();

    // ========= SOCIAL LINKS =========
    sectionTitle("Social Links");

    const links = portfolio.socialLinks || {};

    if (links.github) doc.text("GitHub: " + links.github);
    if (links.linkedin) doc.text("LinkedIn: " + links.linkedin);
    if (links.website) doc.text("Website: " + links.website);

    if (!links.github && !links.linkedin && !links.website) {
      doc.fontSize(12).fillColor("#333333").text("No links added.");
    }

    doc.end();
  } catch (err) {
    console.error("PDF ERROR:", err);
    res.status(500).send("Error generating PDF");
  }
};

module.exports = { generatePDF };
