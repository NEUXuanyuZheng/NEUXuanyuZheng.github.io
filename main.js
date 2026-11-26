(function () {
  const $ = (id) => document.getElementById(id);
  const ME = SITE.name;

  const ICONS = {
    email: '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z"/></svg>',
    scholar: '<svg viewBox="0 0 24 24"><path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.84 3.94A8.7 8.7 0 0 1 12 9.75c2.98 0 5.6 1.46 7.16 3.69L24 9.5 12 0z"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  };

  // header
  $("name").innerHTML = `${SITE.name}<span class="zh">${SITE.nameZh}</span>`;
  $("role").textContent = SITE.title;
  $("org").textContent = SITE.org;
  const chips = [
    `<a class="chip" href="mailto:${SITE.email}">${ICONS.email}${SITE.email}</a>`,
    SITE.links.scholar && `<a class="chip" href="${SITE.links.scholar}" target="_blank" rel="noopener">${ICONS.scholar}Google Scholar</a>`,
    SITE.links.github && `<a class="chip" href="${SITE.links.github}" target="_blank" rel="noopener">${ICONS.github}GitHub</a>`,
    `<span class="chip">${ICONS.pin}${SITE.city}</span>`,
  ].filter(Boolean);
  $("contact").innerHTML = chips.join("");

  $("bio").innerHTML = BIO;

  // hiring
  if (HIRING) {
    $("hiring").innerHTML = `<div class="hire"><h3>📢 ${HIRING.title}</h3><p>${HIRING.text}</p>
      <ul>${HIRING.points.map((p) => `<li>${p}</li>`).join("")}</ul><p>${HIRING.contact}</p></div>`;
  }

  $("interest-list").innerHTML = INTERESTS.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join("");
  $("news-list").innerHTML = NEWS.map(([d, t]) => `<li><span class="date">${d}</span><span>${t}</span></li>`).join("");

  // publications
  $("scholar-link").href = SITE.links.scholar;
  const MAX_AUTHORS = 10;
  function authorHTML(p) {
    const eq = p.eq || 0;
    const fmt = (a, i) => {
      let s = a === ME ? `<b>${a}</b>` : a;
      if (i < eq) s += "*";
      return s;
    };
    const all = p.authors.map(fmt);
    if (all.length <= MAX_AUTHORS) return all.join(", ");
    const me = p.authors.indexOf(ME);
    const head = all.slice(0, 6);
    let short = head.join(", ");
    if (me >= 6) short += `, …, ${all[me]}`;
    short += `, et al.`;
    const id = "a" + p.id.replace(".", "");
    return `<span id="${id}-s">${short} <span class="more-authors" onclick="document.getElementById('${id}-s').hidden=true;document.getElementById('${id}-f').hidden=false">[+${all.length - head.length - (me >= 6 ? 1 : 0)}]</span></span><span id="${id}-f" hidden>${all.join(", ")}</span>`;
  }
  function paperHTML(p) {
    const links = [[`paper`, `https://arxiv.org/abs/${p.id}`], ...(p.extra || [])]
      .map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("");
    const tags = (p.tags || []).map((t) => `<span class="tag">${t}</span>`).join("");
    return `<div class="paper" data-tags="${(p.tags || []).join("|")}">
      <div class="pimg">${p.highlight ? `<span class="badge">${p.highlight}</span>` : ""}
        <img src="assets/thumbs/${p.id}.jpg" alt="${p.title}" loading="lazy" onerror="this.style.display='none'"></div>
      <div><div class="ptitle">${p.title}</div>
        <div class="pauthors">${authorHTML(p)}</div>
        <div class="pvenue">${p.venue}${tags}</div>
        <div class="plinks">${links}</div></div></div>`;
  }
  $("pub-list").innerHTML = PUBLICATIONS.map(paperHTML).join("");

  const allTags = ["All", ...new Set(PUBLICATIONS.flatMap((p) => p.tags || []))];
  $("filters").innerHTML = allTags.map((t, i) => `<button class="${i ? "" : "active"}" data-t="${t}">${t}</button>`).join("");
  $("filters").addEventListener("click", (e) => {
    const t = e.target.dataset.t;
    if (!t) return;
    document.querySelectorAll("#filters button").forEach((b) => b.classList.toggle("active", b.dataset.t === t));
    document.querySelectorAll(".paper").forEach((el) => {
      el.style.display = t === "All" || el.dataset.tags.split("|").includes(t) ? "" : "none";
    });
  });

  $("footer").innerHTML = `&copy; ${new Date().getFullYear()} ${SITE.name} &nbsp;·&nbsp; Last updated: ${SITE.lastUpdated}`;
})();
