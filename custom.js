(() => {
  const certifications = [
    {
      title: "AWS Certified Advanced Networking - Specialty",
      issuer: "Amazon Web Services (AWS)",
      date: "Issued Jul 2025 · Expires Jul 2028",
      icon: "/images/skills/aws.svg"
    },
    {
      title: "Oracle AI Vector Search Certified Professional",
      issuer: "Oracle",
      date: "Issued Jul 2025",
      icon: "/images/skills/oracle.svg"
    },
    {
      title: "Oracle Certified Professional, MySQL 8.0 Database Administrator",
      issuer: "Oracle",
      date: "Issued Jun 2025",
      icon: "/images/skills/oracle.svg"
    },
    {
      title: "AWS Certified Solutions Architect - Associate",
      issuer: "Amazon Web Services (AWS)",
      date: "Issued Jul 2025 · Expires Jul 2028",
      icon: "/images/skills/aws.svg"
    },
    {
      title: "VMware Certified Professional 5",
      issuer: "VMware",
      date: "Issued Mar 2013",
      meta: "Credential ID 142250",
      skills: "VMware vSphere, VMware NSX, virtualization",
      icon: "/images/skills/vmware.svg"
    },
    {
      title: "Cisco Certified Network Professional (CCNP)",
      issuer: "Cisco",
      date: "Issued Dec 2008 · Expires Dec 2011",
      meta: "Credential ID CSC011533265",
      skills: "Routing, VLAN, BGP, OSPF, switching",
      icon: "/images/skills/cisco.svg"
    }
  ];

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const createCertifications = () => {
    const header = document.createElement("div");
    header.id = "certifications";
    header.className = "header certifications-header";
    header.textContent = "Certifications";

    const section = document.createElement("div");
    section.className = "section-content-container certifications-section";
    section.innerHTML = certifications
      .map((cert) => {
        const meta = cert.meta
          ? `<div class="cert-meta">${escapeHtml(cert.meta)}</div>`
          : "";
        const skills = cert.skills
          ? `<div class="cert-skills"><strong>Skills:</strong> ${escapeHtml(cert.skills)}</div>`
          : "";

        return `
          <article class="cert-card">
            <img class="cert-icon" src="${escapeHtml(cert.icon)}" alt="${escapeHtml(cert.issuer)} logo" loading="lazy">
            <div class="cert-body">
              <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
              <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
              <div class="cert-date">${escapeHtml(cert.date)}</div>
              ${meta}
              ${skills}
            </div>
          </article>
        `;
      })
      .join("");

    return { header, section };
  };

  const mountCertifications = () => {
    if (document.getElementById("certifications")) return true;

    const skillsHeader = document.getElementById("skills");
    if (!skillsHeader || !skillsHeader.parentElement) return false;

    const { header, section } = createCertifications();
    skillsHeader.parentElement.insertBefore(header, skillsHeader);
    skillsHeader.parentElement.insertBefore(section, skillsHeader);
    return true;
  };

  const mountGalleryAndFooter = () => {
    const footer = document.querySelector("#root footer");
    if (!footer) return false;

    const copyright = footer.querySelector("span.text-body-secondary");
    if (copyright?.textContent.includes("Terence.Dev")) {
      copyright.textContent = copyright.textContent.replace("Terence.Dev", "Dongxu.Dev");
    }

    if (window.location.pathname !== "/" || document.getElementById("gallery")) return true;

    const gallery = document.createElement("section");
    gallery.id = "gallery";
    gallery.className = "home-gallery";
    gallery.setAttribute("aria-labelledby", "gallery-title");
    gallery.innerHTML = `
      <h2 class="header" id="gallery-title">Gallery</h2>
      <p>Landscape and drone photography</p>
      <div class="home-gallery__photos">
        <a href="/photography/"><img src="/images/photography/thumbs/photo-01-2018-07-01-11-57-img-1575.jpg" alt="Mountain landscape — open the photo gallery" loading="lazy"></a>
        <a href="/photography/"><img src="/images/photography/thumbs/photo-16-2025-07-19-12-50-img-7961.jpg" alt="Lake landscape — open the photo gallery" loading="lazy"></a>
        <a href="/photography/"><img src="/images/photography/thumbs/photo-24-dji-0339.jpg" alt="Aerial coastal landscape — open the photo gallery" loading="lazy"></a>
      </div>
      <a class="home-gallery__link" href="/photography/">View the full gallery</a>`;
    footer.before(gallery);
    if (window.location.hash === "#gallery") gallery.scrollIntoView();
    return true;
  };

  // An older cached projects.json may still contain the relocated gallery.
  const hideCachedPhotographyCard = () => {
    for (const title of document.querySelectorAll("#projects + .section-content-container .card-title")) {
      if (title.textContent.trim() === "Photography") {
        const column = title.closest(".col");
        if (column) column.hidden = true;
      }
    }
  };
  const reconcileCachedContent = () => {
    hideCachedPhotographyCard();

    for (const link of document.querySelectorAll('.navbar__link[href="/#projects"]')) {
      if (link.textContent.trim() === "Case Studies") link.textContent = "Projects & Writing";
    }

    const heading = document.getElementById("projects");
    if (heading?.textContent.trim() === "Case Studies") {
      heading.textContent = "Projects, Case Studies & Technical Writing";
    }
  };

  const root = document.getElementById("root");
  if (root) new MutationObserver(reconcileCachedContent).observe(root, { childList: true, subtree: true });
  reconcileCachedContent();

  const timer = window.setInterval(() => {
    const certificationsReady = mountCertifications();
    const galleryAndFooterReady = mountGalleryAndFooter();
    if (certificationsReady && galleryAndFooterReady) window.clearInterval(timer);
  }, 100);

  window.setTimeout(() => window.clearInterval(timer), 10000);
})();
