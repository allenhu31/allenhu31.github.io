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

  const portfolioGroups = [
    ["projects", "Projects & Topologies"],
    ["case-studies", "Case Studies"],
    ["technical-writing", "Technical Writing"]
  ];

  const portfolioElement = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  };

  const createPortfolioCard = (item) => {
    const card = portfolioElement("article", "portfolio-card");
    const heading = portfolioElement("h3", "portfolio-card__title", item.title);
    if (item.id) {
      card.id = "case-" + item.id;
      card.tabIndex = -1;
      heading.id = card.id + "-title";
      card.setAttribute("aria-labelledby", heading.id);
    }
    card.append(heading);

    const body = item.bodyText.trim();
    if (body.startsWith("- ")) {
      const list = portfolioElement("ul", "portfolio-card__description");
      for (const entry of body.split(/\r?\n/)) {
        if (entry.trim()) list.append(portfolioElement("li", "", entry.replace(/^- /, "")));
      }
      card.append(list);
    } else {
      card.append(portfolioElement("p", "portfolio-card__description", body));
    }

    const links = portfolioElement("div", "portfolio-card__links");
    for (const { href, text } of item.links) {
      const url = new URL(href, window.location.href);
      if (!["https:", "http:"].includes(url.protocol)) continue;
      const link = portfolioElement("a", "btn btn-outline-dark", text);
      link.href = url.origin === "https://allenhu31.github.io" ? url.pathname + url.search + url.hash : url.href;
      links.append(link);
    }
    card.append(links);

    const tags = portfolioElement("ul", "portfolio-card__tags");
    for (const tag of item.tags) tags.append(portfolioElement("li", "", tag));
    card.append(tags);
    return card;
  };

  let portfolioRequested = false;
  let experienceCases = [];

  const goToCase = (hash, focus = false) => {
    if (!hash.startsWith("#case-")) return false;
    const card = document.getElementById(hash.slice(1));
    if (!card) return false;
    if (focus) card.focus({ preventScroll: true });
    card.scrollIntoView({ block: "start", behavior: "instant" });
    return true;
  };

  const mountExperienceCaseLinks = () => {
    for (const body of document.querySelectorAll("#experience + .section-content-container .body-container")) {
      if (body.querySelector(".experience-case-links")) continue;
      const company = body.querySelector("h4")?.textContent.trim();
      const cases = experienceCases.filter((item) => item.experienceCompany === company);
      if (!cases.length) continue;
      const allProjects = cases.every((item) => item.category === "projects");
      const allCases = cases.every((item) => item.category === "case-studies");
      const prefix = allProjects
        ? (cases.length > 1 ? "Related projects: " : "Related project: ")
        : allCases
          ? (cases.length > 1 ? "Related cases: " : "Related case: ")
          : "Related work: ";
      const links = portfolioElement("p", "experience-case-links", prefix);
      cases.forEach((item, index) => {
        if (index) links.append(" · ");
        const link = portfolioElement("a", "", item.title);
        link.href = "#case-" + item.id;
        link.addEventListener("click", (event) => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const hash = link.hash;
          if (!document.getElementById(hash.slice(1))) return;
          event.preventDefault();
          if (window.location.hash !== hash) window.history.pushState(null, "", hash);
          goToCase(hash, true);
        });
        links.append(link);
      });
      body.append(links);
    }
  };

  const mountPortfolio = () => {
    const legacy = document.getElementById("projects")?.nextElementSibling;
    if (!legacy?.matches(".section-content-container")) return false;
    if (portfolioRequested) return true;
    portfolioRequested = true;

    fetch("/profile/projects.json?v=timeline-2")
      .then((response) => {
        if (!response.ok) throw new Error("Portfolio data unavailable");
        return response.json();
      })
      .then(({ projects }) => {
        const collection = portfolioElement("div", "portfolio-groups");
        for (const [key, label] of portfolioGroups) {
          const items = projects.filter(({ category }) => category === key);
          if (!items.length) continue;
          const section = portfolioElement("section", "portfolio-group");
          const heading = portfolioElement("h2", "portfolio-group__heading", label);
          heading.id = "portfolio-" + key;
          section.setAttribute("aria-labelledby", heading.id);
          if (key === "case-studies") {
            const timeline = portfolioElement("ol", "case-timeline");
            for (const item of items.sort((a, b) => (b.date || "").localeCompare(a.date || ""))) {
              const row = portfolioElement("li", "case-timeline__item");
              row.append(portfolioElement("span", "case-timeline__date", item.dateLabel || "Date not recorded"), createPortfolioCard(item));
              timeline.append(row);
            }
            section.append(heading, timeline);
          } else {
            const grid = portfolioElement("div", "portfolio-group__grid");
            for (const item of items) grid.append(createPortfolioCard(item));
            section.append(heading, grid);
          }
          collection.append(section);
        }
        experienceCases = projects.filter((item) => item.id && item.experienceCompany);
        if (!collection.children.length) return;
        legacy.after(collection);
        legacy.classList.add("portfolio-legacy");
        mountExperienceCaseLinks();
        const experience = document.getElementById("experience")?.parentElement;
        if (experience) new MutationObserver(mountExperienceCaseLinks).observe(experience, { childList: true, subtree: true });
        goToCase(window.location.hash);
      })
      .catch(() => { /* Leave the original list available if the grouped data fails. */ });

    return true;
  };

  const timer = window.setInterval(() => {
    const certificationsReady = mountCertifications();
    const galleryAndFooterReady = mountGalleryAndFooter();
    const portfolioReady = mountPortfolio();
    if (certificationsReady && galleryAndFooterReady && portfolioReady) window.clearInterval(timer);
  }, 100);

  window.setTimeout(() => window.clearInterval(timer), 10000);
})();
