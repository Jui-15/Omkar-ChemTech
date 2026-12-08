
"use strict";

/* OMKAR CHEMTECH WEBSITE
   Single-page website with individual service and chemical detail views.
   WhatsApp enquiries: Binal Joshi - +91 96247 00224
*/

const WHATSAPP_NUMBER = "919624700224";

const services = [
  {
    id: "engineering",
    number: "01",
    icon: "⚙",
    title: "Engineering",
    short: "Industrial engineering, fabrication and project execution.",
    intro: "Engineering solutions that support industrial infrastructure, process systems and plant development.",
    overview: "Omkar ChemTech supports industrial engineering requirements through fabrication, mechanical erection, piping solutions and plant-related project work. The scope of each assignment can be discussed according to site requirements and project specifications.",
    offerings: [
      "Mechanical erection and installation",
      "MS, SS and GI piping work",
      "Process equipment fabrication",
      "HDPE and PPRC pipeline solutions",
      "Scrubber system solutions",
      "Plant commissioning support"
    ]
  },
  {
    id: "maintenance",
    number: "02",
    icon: "🔧",
    title: "Maintenance",
    short: "Planned maintenance, shutdowns and plant support.",
    intro: "Practical maintenance support to help industrial facilities maintain dependable operations.",
    overview: "Industrial equipment and infrastructure require consistent attention. Our maintenance-related services include maintenance contract support, shutdown and turnaround work, and plant maintenance assistance based on the agreed scope.",
    offerings: [
      "Annual maintenance contract support",
      "Plant maintenance activities",
      "Shutdown and turnaround work",
      "Mechanical maintenance support",
      "Maintenance of industrial piping",
      "Project and site coordination"
    ]
  },
  {
    id: "fire-safety",
    number: "03",
    icon: "🧯",
    title: "Fire Safety",
    short: "Fire protection infrastructure and equipment maintenance.",
    intro: "Fire safety support for industrial sites, facilities and operating environments.",
    overview: "Fire protection systems are an important part of industrial risk management. Omkar ChemTech offers support related to fire hydrant line fabrication and maintenance of fire-fighting equipment. Site-specific requirements and applicable standards should be reviewed for every assignment.",
    offerings: [
      "Fire hydrant line fabrication",
      "Fire-fighting equipment maintenance",
      "Fire equipment AMC support",
      "Industrial fire protection support",
      "Coordination for site requirements",
      "Fire safety-related project assistance"
    ]
  },
  {
    id: "chemical",
    number: "04",
    icon: "⚗",
    title: "Chemical",
    short: "Industrial chemical sourcing and product enquiries.",
    intro: "A broad industrial chemical portfolio for businesses and manufacturing operations.",
    overview: "Our chemical portfolio covers acids, basic chemicals, solvents and inorganic chemicals. Product requirements can be discussed with our team. Specific grades, concentrations, packaging, availability and commercial terms must be confirmed for each enquiry.",
    offerings: [
      "Industrial acids",
      "Basic and alkali chemicals",
      "Industrial solvents",
      "Inorganic chemicals and salts",
      "Spent solvent-related enquiries",
      "Product-specific sourcing enquiries"
    ]
  },
  {
    id: "environment",
    number: "05",
    icon: "♻",
    title: "Environment",
    short: "Environmental support and industrial waste management.",
    intro: "Environmental support focused on responsible industrial operations and waste management.",
    overview: "Industrial environmental requirements need careful planning and appropriate regulatory coordination. Our service scope includes waste and by-product management support, including liquid, solid and semi-solid waste streams, subject to applicable authorisations and requirements.",
    offerings: [
      "Industrial waste management support",
      "Liquid waste-related enquiries",
      "Solid waste-related enquiries",
      "Semi-solid waste-related enquiries",
      "By-product management coordination",
      "ETP operator manpower support",
      "MEE operator manpower support"
    ]
  },
  {
    id: "hse",
    number: "06",
    icon: "🦺",
    title: "HSE",
    short: "Health, safety and environmental consulting support.",
    intro: "Supporting safer workplaces through industrial HSE services and compliance-related assistance.",
    overview: "Health, Safety and Environment practices are essential to responsible industrial operations. Our HSE-related scope includes safety audits, risk assessment support, emergency planning and assistance with selected regulatory documentation and operational requirements.",
    offerings: [
      "Safety audits as per IS 14489",
      "Permit-to-work system support",
      "QRA support using DNV methodology",
      "On-site emergency planning",
      "PESO licence-related assistance",
      "CTE / CCA amendment assistance",
      "Monthly Patrak and Form IV / V support",
      "HSE consulting and coordination"
    ]
  }
];

const chemicals = [
  // ACIDS
  { id: "hydrochloric-acid", name: "Hydrochloric Acid", formula: "HCl", category: "Acids", overview: "An inorganic acid used in a range of industrial processing, cleaning and chemical manufacturing applications.", applications: ["Chemical manufacturing", "Metal pickling and surface treatment", "pH adjustment in industrial processes", "Water treatment applications"] },
  { id: "sulphuric-acid", name: "Sulphuric Acid", formula: "H₂SO₄", category: "Acids", overview: "A major industrial inorganic acid used in chemical manufacturing and several industrial processing operations.", applications: ["Fertiliser manufacturing", "Chemical processing", "Metal processing", "Industrial manufacturing"] },
  { id: "nitric-acid", name: "Nitric Acid", formula: "HNO₃", category: "Acids", overview: "An inorganic acid used in industrial chemical production and selected metal-processing applications.", applications: ["Chemical manufacturing", "Fertiliser production", "Metal treatment", "Industrial processing"] },
  { id: "acetic-acid", name: "Acetic Acid", formula: "CH₃COOH", category: "Acids", overview: "An organic acid used as a chemical intermediate and in a variety of industrial manufacturing processes.", applications: ["Chemical intermediates", "Textile processing", "Industrial formulations", "Manufacturing processes"] },
  { id: "phosphoric-acid", name: "Phosphoric Acid", formula: "H₃PO₄", category: "Acids", overview: "A phosphorus-containing inorganic acid used in fertiliser production, surface treatment and other industrial applications.", applications: ["Fertiliser manufacturing", "Metal surface treatment", "Industrial cleaning formulations", "Chemical processing"] },

  // BASIC CHEMICALS
  { id: "caustic-soda-lye", name: "Caustic Soda Lye", formula: "NaOH", category: "Basic Chemicals", overview: "An aqueous solution of sodium hydroxide used in industrial processing and chemical manufacturing.", applications: ["Textile processing", "Chemical manufacturing", "pH control", "Industrial cleaning processes"] },
  { id: "caustic-soda-flakes", name: "Caustic Soda Flakes", formula: "NaOH", category: "Basic Chemicals", overview: "Solid sodium hydroxide used as an industrial alkali in chemical processing and manufacturing.", applications: ["Soap and detergent manufacturing", "Chemical processing", "Textile applications", "Industrial production"] },
  { id: "sodium-silicate", name: "Sodium Silicate", formula: "Na₂SiO₃", category: "Basic Chemicals", overview: "An inorganic silicate used in industrial formulations, binders and manufacturing processes.", applications: ["Detergent formulations", "Adhesives and binders", "Construction materials", "Industrial applications"] },
  { id: "soda-ash-light", name: "Soda Ash Light", formula: "Na₂CO₃", category: "Basic Chemicals", overview: "Light-grade sodium carbonate used as an alkali in a range of industrial applications.", applications: ["Glass manufacturing", "Detergents", "Chemical production", "Water treatment"] },
  { id: "hydrogen-peroxide", name: "Hydrogen Peroxide", formula: "H₂O₂", category: "Basic Chemicals", overview: "An oxidising chemical used in controlled industrial processes and selected treatment applications.", applications: ["Textile and pulp processing", "Industrial bleaching", "Water treatment", "Chemical manufacturing"] },
  { id: "liquor-ammonia", name: "Liquor Ammonia", formula: "NH₃(aq)", category: "Basic Chemicals", overview: "An aqueous ammonia solution used in industrial processing and chemical applications.", applications: ["Chemical manufacturing", "Industrial cleaning formulations", "pH adjustment", "Process applications"] },
  { id: "ferric-chloride", name: "Ferric Chloride Liquid", formula: "FeCl₃", category: "Basic Chemicals", overview: "An iron-based chemical commonly used as a coagulant in water and wastewater treatment.", applications: ["Effluent treatment", "Wastewater treatment", "Phosphorus removal", "Industrial water treatment"] },

  // SOLVENTS
  { id: "mix-solvent", name: "Mix Solvent", formula: "Mixture", category: "Solvents", overview: "A solvent blend whose exact composition depends on the specific product. Composition and suitability must be confirmed before use.", applications: ["Industrial formulation", "Cleaning processes", "Manufacturing applications", "Solvent-related process requirements"] },
  { id: "ethanol", name: "Ethanol", formula: "C₂H₅OH", category: "Solvents", overview: "An organic alcohol used as a solvent and chemical input across several industries.", applications: ["Industrial formulations", "Chemical manufacturing", "Cleaning applications", "Process solvent use"] },
  { id: "methanol", name: "Methanol", formula: "CH₃OH", category: "Solvents", overview: "A simple alcohol used as an industrial solvent, chemical feedstock and process input.", applications: ["Chemical manufacturing", "Resin production", "Industrial solvent applications", "Chemical intermediates"] },
  { id: "acetone", name: "Acetone", formula: "C₃H₆O", category: "Solvents", overview: "A widely used organic solvent for industrial formulations and manufacturing processes.", applications: ["Paints and coatings", "Chemical manufacturing", "Industrial cleaning", "Resin and polymer applications"] },
  { id: "toluene", name: "Toluene", formula: "C₇H₈", category: "Solvents", overview: "An aromatic hydrocarbon solvent and chemical feedstock used in industrial manufacturing.", applications: ["Paints and coatings", "Chemical intermediates", "Industrial formulations", "Manufacturing processes"] },
  { id: "hexene", name: "Hexene", formula: "C₆H₁₂", category: "Solvents", overview: "A six-carbon olefin used primarily as a chemical feedstock. The specific isomer should be confirmed.", applications: ["Polymer production", "Chemical synthesis", "Industrial feedstock applications"] },
  { id: "xylene", name: "Xylene", formula: "C₈H₁₀", category: "Solvents", overview: "An aromatic hydrocarbon used as an industrial solvent and chemical feedstock.", applications: ["Paints and coatings", "Printing and formulation", "Chemical manufacturing", "Industrial processing"] },
  { id: "benzene", name: "Benzene", formula: "C₆H₆", category: "Solvents", overview: "An aromatic hydrocarbon used as an industrial chemical feedstock. It is a known carcinogenic hazard and requires strict regulatory controls.", applications: ["Petrochemical feedstock", "Chemical intermediate production", "Industrial chemical manufacturing"] },
  { id: "mdc", name: "MDC (Methylene Dichloride)", formula: "CH₂Cl₂", category: "Solvents", overview: "Methylene dichloride, also known as dichloromethane, is a chlorinated solvent used in selected industrial applications.", applications: ["Industrial chemical processing", "Solvent applications", "Manufacturing processes"] },
  { id: "edc", name: "EDC (Ethylene Dichloride)", formula: "C₂H₄Cl₂", category: "Solvents", overview: "Ethylene dichloride, also known as 1,2-dichloroethane, is an industrial chemical intermediate.", applications: ["Vinyl chloride production", "Petrochemical processing", "Chemical manufacturing"] },

  // INORGANIC CHEMICALS
  { id: "sodium-sulphate", name: "Sodium Sulphate", formula: "Na₂SO₄", category: "Inorganic Chemicals", overview: "An inorganic sodium salt used in detergent, glass, paper and other industrial manufacturing processes.", applications: ["Detergent manufacturing", "Glass production", "Pulp and paper processing", "Textile applications"] },
  { id: "ammonium-sulphate", name: "Ammonium Sulphate", formula: "(NH₄)₂SO₄", category: "Inorganic Chemicals", overview: "An inorganic ammonium salt commonly used as a nitrogen and sulphur fertiliser and in industrial applications.", applications: ["Agriculture and fertilisers", "Chemical manufacturing", "Industrial processing"] },
  { id: "potassium-sulphate", name: "Potassium Sulphate", formula: "K₂SO₄", category: "Inorganic Chemicals", overview: "An inorganic potassium salt used mainly in fertiliser applications and selected industrial processes.", applications: ["Fertiliser manufacturing", "Agriculture", "Industrial chemical applications"] },
  { id: "magnesium-sulphate", name: "Magnesium Sulphate", formula: "MgSO₄", category: "Inorganic Chemicals", overview: "A magnesium salt available in different forms and used in agricultural and industrial applications.", applications: ["Agricultural formulations", "Chemical manufacturing", "Industrial applications"] },
  { id: "zinc-sulphate", name: "Zinc Sulphate", formula: "ZnSO₄", category: "Inorganic Chemicals", overview: "An inorganic zinc salt used in agricultural formulations and industrial chemical applications.", applications: ["Fertilisers and micronutrients", "Chemical manufacturing", "Industrial formulations"] },
  { id: "sodium-metabisulphite", name: "Sodium Metabisulphite", formula: "Na₂S₂O₅", category: "Inorganic Chemicals", overview: "An inorganic salt used as a reducing agent and preservative in selected industrial processes.", applications: ["Water treatment", "Industrial processing", "Chemical manufacturing", "Selected food-related applications subject to regulations"] },
  { id: "potassium-nitrate", name: "Potassium Nitrate", formula: "KNO₃", category: "Inorganic Chemicals", overview: "An inorganic nitrate salt used in fertiliser and other regulated industrial applications.", applications: ["Fertiliser production", "Agricultural applications", "Industrial chemical processing"] },
  { id: "sodium-nitrate", name: "Sodium Nitrate", formula: "NaNO₃", category: "Inorganic Chemicals", overview: "An inorganic nitrate salt used in selected industrial and chemical manufacturing processes.", applications: ["Chemical manufacturing", "Industrial processing", "Selected agricultural applications"] },
  { id: "ferrous-sulphate", name: "Ferrous Sulphate", formula: "FeSO₄", category: "Inorganic Chemicals", overview: "An iron salt used in water treatment, chemical processing and agricultural applications.", applications: ["Water and wastewater treatment", "Agricultural formulations", "Chemical manufacturing"] },
  { id: "barium-carbonate", name: "Barium Carbonate", formula: "BaCO₃", category: "Inorganic Chemicals", overview: "An inorganic barium compound used in selected ceramic, glass and industrial manufacturing applications.", applications: ["Ceramic manufacturing", "Specialty glass", "Industrial chemical production"] },
  { id: "calcium-chloride", name: "Calcium Chloride", formula: "CaCl₂", category: "Inorganic Chemicals", overview: "An inorganic calcium salt used in industrial processing, moisture control and selected treatment applications.", applications: ["Industrial process applications", "Moisture control", "Water treatment", "Construction-related applications"] },
  { id: "magnesium-chloride", name: "Magnesium Chloride", formula: "MgCl₂", category: "Inorganic Chemicals", overview: "An inorganic magnesium salt used in industrial processes and selected manufacturing applications.", applications: ["Chemical manufacturing", "Industrial processing", "Construction-related applications"] }
];

const app = document.getElementById("app");
const homePage = document.getElementById("homePage");
const detailPage = document.getElementById("detailPage");
const detailContent = document.getElementById("detailContent");
const serviceGrid = document.getElementById("serviceGrid");
const chemicalGrid = document.getElementById("chemicalGrid");
const categoryFilters = document.getElementById("categoryFilters");
const chemicalSearch = document.getElementById("chemicalSearch");

let activeCategory = "All";

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderServices() {
  serviceGrid.innerHTML = services.map(service => `
    <a class="service-card" href="#service/${service.id}">
      <span class="service-number">${service.number} / 06</span>
      <span class="service-icon" aria-hidden="true">${service.icon}</span>
      <h3>${service.title}</h3>
      <p>${service.short}</p>
      <span class="card-link">EXPLORE SERVICE <span>↗</span></span>
    </a>
  `).join("");
}

function renderFilters() {
  const categories = ["All", ...new Set(chemicals.map(item => item.category))];

  categoryFilters.innerHTML = categories.map(category => `
    <button class="filter-btn ${category === activeCategory ? "active" : ""}"
      type="button" data-category="${category}">
      ${category}
    </button>
  `).join("");
}

function renderChemicals() {
  const query = (chemicalSearch?.value || "").trim().toLowerCase();

  const filtered = chemicals.filter(item => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = `${item.name} ${item.formula} ${item.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    chemicalGrid.innerHTML = `<div class="no-results">No matching chemicals found. Try another search.</div>`;
    return;
  }

  chemicalGrid.innerHTML = filtered.map(item => `
    <a class="chemical-card" href="#chemical/${item.id}">
      <div class="chemical-category">${item.category}</div>
      <div class="chemical-formula">${item.formula}</div>
      <h3>${item.name}</h3>
      <span class="chemical-open">VIEW PRODUCT <span>↗</span></span>
    </a>
  `).join("");
}

function serviceDetail(service) {
  const enquiry = whatsappLink(`Hello Omkar ChemTech, I would like to enquire about your ${service.title} services. Please share more details.`);
  return `
    <div class="detail-hero">
      <div class="detail-hero-inner">
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#expertise">Our Expertise</a> / ${service.title}</div>
        <div class="eyebrow light">OUR EXPERTISE · ${service.number} / 06</div>
        <h1>${service.title}</h1>
        <p>${service.intro}</p>
      </div>
    </div>
    <div class="detail-body">
      <a class="back-link" href="#expertise">← Back to all services</a>
      <div class="detail-layout">
        <div class="detail-main">
          <div class="eyebrow">SERVICE OVERVIEW</div>
          <h2>${service.title} solutions for industry.</h2>
          <p>${service.overview}</p>
          <h3>Our service capabilities</h3>
          <ul class="detail-list">
            ${service.offerings.map(item => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <aside class="detail-aside">
          <h3>Discuss your requirement</h3>
          <p>Share your project scope or site requirements with our team. We can discuss the appropriate service support for your facility.</p>
          <a class="btn btn-green" href="${enquiry}" target="_blank" rel="noopener">Enquire on WhatsApp ↗</a>
          <a class="btn btn-outline" style="background:var(--navy);margin-top:9px" href="mailto:omkarchemtech0312@gmail.com?subject=${encodeURIComponent(service.title + " Enquiry")}">Send an email ↗</a>
        </aside>
      </div>
    </div>
  `;
}

function chemicalDetail(item) {
  const enquiry = whatsappLink(`Hello Omkar ChemTech, I would like to enquire about ${item.name} (${item.formula}). Please share the available product specifications and supply details.`);
  return `
    <div class="detail-hero">
      <div class="detail-hero-inner">
        <div class="breadcrumb"><a href="#home">Home</a> / <a href="#chemicals">Chemicals</a> / ${item.name}</div>
        <div class="eyebrow light">CHEMICAL PORTFOLIO · ${item.category.toUpperCase()}</div>
        <h1>${item.name}</h1>
        <p>${item.overview}</p>
        <span class="formula-large">${item.formula}</span>
      </div>
    </div>
    <div class="detail-body">
      <a class="back-link" href="#chemicals">← Back to chemical catalogue</a>
      <div class="detail-layout">
        <div class="detail-main">
          <div class="eyebrow">PRODUCT OVERVIEW</div>
          <h2>${item.name}</h2>
          <p>${item.overview}</p>
          <h3>Typical industrial applications</h3>
          <ul class="detail-list">
            ${item.applications.map(application => `<li>${application}</li>`).join("")}
          </ul>
          <h3>Product information and specifications</h3>
          <p>Available grade, concentration, purity, physical form, packaging, quantity and supply terms must be confirmed directly with our team for the specific product requirement. These details are not assumed or guaranteed by this catalogue.</p>
          <h3>Safety and handling</h3>
          <p>Always review the current product-specific Safety Data Sheet (SDS), applicable transport and storage requirements, workplace risk assessment and relevant local regulations before handling any chemical. Suitability depends on the product specification and intended process.</p>
        </div>
        <aside class="detail-aside">
          <h3>Enquire about this chemical</h3>
          <p>Contact our team to discuss product specifications, grade, availability, packaging and your industrial requirement.</p>
          <a class="btn btn-green" href="${enquiry}" target="_blank" rel="noopener">Enquire on WhatsApp ↗</a>
          <a class="btn btn-outline" style="background:var(--navy);margin-top:9px" href="mailto:omkarchemtech0312@gmail.com?subject=${encodeURIComponent(item.name + " Enquiry")}">Send an email ↗</a>
          <p style="margin-top:22px"><b>Product:</b> ${item.name}<br><b>Formula:</b> ${item.formula}<br><b>Category:</b> ${item.category}</p>
        </aside>
      </div>
    </div>
  `;
}

function renderNotFound() {
  return `
    <div class="detail-hero">
      <div class="detail-hero-inner">
        <div class="eyebrow light">PAGE NOT FOUND</div>
        <h1>Let's get you back.</h1>
        <p>The page you're looking for may have moved or the link may be incorrect.</p>
        <a class="btn btn-green" href="#home">Return to homepage ↗</a>
      </div>
    </div>
  `;
}

function closeMenu() {
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

function showHome(hash) {
  detailPage.hidden = true;
  homePage.hidden = false;

  if (hash && hash !== "#home") {
    const targetId = hash.slice(1);
    requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function showDetail(content) {
  homePage.hidden = true;
  detailPage.hidden = false;
  detailContent.innerHTML = content;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleRoute() {
  closeMenu();
  const hash = decodeURIComponent(window.location.hash || "#home");

  if (hash.startsWith("#service/")) {
    const id = hash.split("/")[1];
    const service = services.find(item => item.id === id);
    showDetail(service ? serviceDetail(service) : renderNotFound());
    return;
  }

  if (hash.startsWith("#chemical/")) {
    const id = hash.split("/")[1];
    const chemical = chemicals.find(item => item.id === id);
    showDetail(chemical ? chemicalDetail(chemical) : renderNotFound());
    return;
  }

  if (hash === "#home" || hash === "#") {
    showHome("#home");
    return;
  }

  // Normal homepage section links.
  showHome(hash);
}

function initMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  nav.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });
}

function initCatalogue() {
  renderFilters();
  renderChemicals();

  categoryFilters.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;
    renderFilters();
    renderChemicals();
  });

  chemicalSearch.addEventListener("input", renderChemicals);
}

function init() {
  document.getElementById("year").textContent = new Date().getFullYear();

  renderServices();
  initCatalogue();
  initMenu();

  window.addEventListener("hashchange", handleRoute);

  // If the page is opened without a hash, establish the home route.
  if (!window.location.hash) {
    history.replaceState(null, "", "#home");
  }

  handleRoute();
}

document.addEventListener("DOMContentLoaded", init);
