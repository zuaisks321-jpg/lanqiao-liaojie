// Interactive controllers for 《蓝桥杯单片机零基础入门》

document.addEventListener("DOMContentLoaded", () => {
  const data = window.COURSE_DATA;
  if (!data) return;

  initNavigation(data);
  initRevealAndCounters();
  initSection02Cases();
  initSection05Board(data.boardModules);
  initSection06CodeLab(data.cModules);
  initSection07Software(data.softwareTools);
  initSection08Flashing(data.flashSteps);
  initSection09ExamHighlight();
  initSection11Timeline(data.timeline);
  initHeroParallax();
});

/* --------------------------------------------------------------------------
   Navigation, Scroll Spy & TOC Drawer
   -------------------------------------------------------------------------- */
function initNavigation(data) {
  const navbar = document.getElementById("navbar");
  const navProgress = document.getElementById("navProgress");
  const sideProgress = document.getElementById("sideProgress");
  const tocDrawer = document.getElementById("tocDrawer");
  const tocList = document.getElementById("tocDrawerList");
  const openBtn = document.getElementById("openTocBtn");
  const closeBtn = document.getElementById("closeTocBtn");
  const navLinks = Array.from(document.querySelectorAll(".navbar__link"));
  const sections = Array.from(document.querySelectorAll("main > section"));

  // Build side dots & TOC drawer items
  data.sections.forEach((sec, idx) => {
    const dot = document.createElement("a");
    dot.href = `#${sec.id}`;
    dot.className = "side-progress__dot" + (idx === 0 ? " is-active" : "");
    dot.dataset.label = `${sec.num} ${sec.title}`;
    dot.dataset.section = sec.id;
    dot.setAttribute("aria-label", sec.title);
    sideProgress.appendChild(dot);

    const item = document.createElement("a");
    item.href = `#${sec.id}`;
    item.className = "toc-drawer__item" + (idx === 0 ? " is-active" : "");
    item.dataset.section = sec.id;
    item.innerHTML = `<span class="toc-drawer__num">${sec.num}</span><span>${sec.title}</span>`;
    item.addEventListener("click", () => toggleDrawer(false));
    tocList.appendChild(item);
  });

  function toggleDrawer(open) {
    tocDrawer.classList.toggle("is-open", open);
    tocDrawer.setAttribute("aria-hidden", String(!open));
  }

  openBtn.addEventListener("click", () => toggleDrawer(true));
  closeBtn.addEventListener("click", () => toggleDrawer(false));
  tocDrawer.addEventListener("click", (e) => {
    if (e.target === tocDrawer) toggleDrawer(false);
  });

  // Scroll spy using IntersectionObserver
  const dots = Array.from(sideProgress.querySelectorAll(".side-progress__dot"));
  const tocItems = Array.from(tocList.querySelectorAll(".toc-drawer__item"));

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        const idx = data.sections.findIndex((s) => s.id === id);
        if (idx === -1) return;

        navProgress.textContent = `${String(idx + 1).padStart(2, "0")} / ${data.sections.length}`;
        const isLight = entry.target.dataset.theme === "light";
        navbar.classList.toggle("navbar--light", isLight);

        navLinks.forEach((el) => el.classList.toggle("is-active", el.dataset.section === id));
        dots.forEach((el) => el.classList.toggle("is-active", el.dataset.section === id));
        tocItems.forEach((el) => el.classList.toggle("is-active", el.dataset.section === id));
      });
    },
    { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
  );

  sections.forEach((s) => spy.observe(s));
}

/* --------------------------------------------------------------------------
   One-time Reveal, Counters, Ratio Bars & Exam Donut
   -------------------------------------------------------------------------- */
function initRevealAndCounters() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");
  const revealObs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach((el) => revealObs.observe(el));

  // Count-up for all [data-count-to] numbers
  const counters = document.querySelectorAll("[data-count-to]");
  if (counters.length) {
    const countObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          obs.unobserve(el);
          const target = Number(el.dataset.countTo);
          if (prefersReduced || Number.isNaN(target)) {
            el.textContent = target;
            return;
          }
          const start = performance.now();
          const duration = 950;
          function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased);
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((el) => countObs.observe(el));
  }

  // Ratio bars & KPI rings animation (Section 04)
  const ratiosSection = document.getElementById("ratiosSection");
  if (ratiosSection) {
    const barObs = new IntersectionObserver(
      (entries, obs) => {
        if (!entries[0].isIntersecting) return;
        obs.disconnect();
        ratiosSection.querySelectorAll(".ratio-bar__fill").forEach((bar) => {
          bar.style.width = bar.dataset.width;
        });
        ratiosSection.querySelectorAll(".ratio-kpi__arc").forEach((arc) => {
          arc.style.strokeDashoffset = arc.dataset.ringOffset;
        });
      },
      { threshold: 0.2 }
    );
    barObs.observe(ratiosSection);
  }

  // Exam 15% vs 85% Donut & Stacked Bar animation (Section 09)
  const examRatioVisual = document.getElementById("examRatioVisual");
  if (examRatioVisual) {
    const examObs = new IntersectionObserver(
      (entries, obs) => {
        if (!entries[0].isIntersecting) return;
        obs.disconnect();
        const arc = document.getElementById("examProgArc");
        const barObj = document.getElementById("examBarObj");
        const barProg = document.getElementById("examBarProg");
        if (arc) arc.style.strokeDashoffset = String(351.86 * 0.15);
        if (barObj) barObj.style.width = "15%";
        if (barProg) barProg.style.width = "85%";
      },
      { threshold: 0.25 }
    );
    examObs.observe(examRatioVisual);
  }
}

/* --------------------------------------------------------------------------
   Section 02: Expandable Case Cards
   -------------------------------------------------------------------------- */
function initSection02Cases() {
  document.querySelectorAll("[data-case]").forEach((card) => {
    const btn = card.querySelector(".case-card__toggle");
    const label = btn.querySelector("span");
    const arrow = btn.querySelector(".toggle-arrow");
    btn.addEventListener("click", () => {
      const expanded = card.classList.toggle("is-expanded");
      btn.setAttribute("aria-expanded", String(expanded));
      label.textContent = expanded ? "收起工作过程" : "展开完整工作过程";
      arrow.textContent = expanded ? "↑" : "↓";
    });
  });
}

/* --------------------------------------------------------------------------
   Section 05: Realistic Interactive PCB Development Board
   -------------------------------------------------------------------------- */
function initSection05Board(modules) {
  const svgGroup = document.getElementById("boardHotspots");
  const leaderGroup = document.getElementById("boardLeaderLine");
  const hoverTag = document.getElementById("pcbHoverTag");
  const pcbWrap = document.getElementById("boardPcbWrap");
  const boardStage = document.getElementById("boardStage");
  const chipsWrap = document.getElementById("boardChips");
  const tableBody = document.getElementById("boardTableBody");
  const detailBox = document.getElementById("boardDetailBox");
  const lockBadge = document.getElementById("boardLockBadge");
  const catEl = document.getElementById("boardDetailCat");
  const titleEl = document.getElementById("boardDetailTitle");
  const descEl = document.getElementById("boardDetailDesc");
  const ns = "http://www.w3.org/2000/svg";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lockedId = null;
  let activeId = "mcu";

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function renderComponentArtwork(g, m) {
    const { x, y, w, h } = m.coords;

    if (m.id === "mcu") {
      // DIP-40 / LQFP Main Chip with silver pins & Pin-1 notch
      for (let i = 0; i < 12; i++) {
        const px = x + 14 + i * 11;
        g.appendChild(svgEl("rect", { x: px, y: y - 7, width: 5, height: 9, rx: 1, fill: "#cbd5e1" }));
        g.appendChild(svgEl("rect", { x: px, y: y + h - 2, width: 5, height: 9, rx: 1, fill: "#cbd5e1" }));
      }
      for (let j = 0; j < 7; j++) {
        const py = y + 14 + j * 13;
        g.appendChild(svgEl("rect", { x: x - 7, y: py, width: 9, height: 5, rx: 1, fill: "#cbd5e1" }));
        g.appendChild(svgEl("rect", { x: x + w - 2, y: py, width: 9, height: 5, rx: 1, fill: "#cbd5e1" }));
      }
      g.appendChild(svgEl("rect", { x, y, width: w, height: h, rx: 6, fill: "url(#icBody)", stroke: "#475569", "stroke-width": 1.4, filter: "url(#compShadow)" }));
      g.appendChild(svgEl("circle", { cx: x + 14, cy: y + 14, r: 4, fill: "#475569" }));
      g.appendChild(svgEl("text", { x: x + w / 2, y: y + h / 2 - 4, "text-anchor": "middle", fill: "#e2e8f0", "font-size": 11, "font-family": "monospace", "font-weight": 700 }).appendChild(document.createTextNode("STC")).parentNode);
      const t2 = svgEl("text", { x: x + w / 2, y: y + h / 2 + 12, "text-anchor": "middle", fill: "#94a3b8", "font-size": 10.5, "font-family": "monospace", "font-weight": 600 });
      t2.textContent = "IAP15F2K61S2";
      g.appendChild(t2);
    } else if (m.id === "led") {
      g.appendChild(svgEl("rect", { x, y, width: w, height: h, rx: 6, fill: "rgba(9,25,18,0.65)", stroke: "rgba(255,255,255,0.22)", "stroke-width": 1 }));
      for (let i = 0; i < 8; i++) {
        const lx = x + 13 + i * 19;
        g.appendChild(svgEl("rect", { x: lx - 4, y: y + 10, width: 8, height: 14, rx: 2, fill: "#1e293b", stroke: "#94a3b8", "stroke-width": 0.8 }));
        g.appendChild(svgEl("circle", { cx: lx, cy: y + 17, r: 3.3, fill: i < 2 ? "#ef4444" : "#64748b" }));
        const lt = svgEl("text", { x: lx, y: y + 38, "text-anchor": "middle", fill: "rgba(255,255,255,0.75)", "font-size": 7.5, "font-family": "monospace" });
        lt.textContent = `L${i + 1}`;
        g.appendChild(lt);
      }
    } else if (m.id === "seg") {
      // Two 4-digit 7-segment display modules side by side
      [0, 1].forEach((blk) => {
        const bx = x + blk * 120;
        g.appendChild(svgEl("rect", { x: bx, y, width: 116, height: h, rx: 4, fill: "#14161c", stroke: "#475569", "stroke-width": 1.3, filter: "url(#compShadow)" }));
        for (let d = 0; d < 4; d++) {
          const dx = bx + 11 + d * 25;
          const dt = svgEl("text", { x: dx, y: y + 48, fill: blk === 0 && d === 2 ? "#ff453a" : "rgba(255,69,58,0.28)", "font-size": 30, "font-family": "monospace", "font-weight": 700 });
          dt.textContent = blk === 0 && d === 2 ? "2" : "8";
          g.appendChild(dt);
        }
      });
      const st = svgEl("text", { x: x + w / 2, y: y + h - 6, "text-anchor": "middle", fill: "rgba(255,255,255,0.6)", "font-size": 8, "font-family": "monospace" });
      st.textContent = "8-DIGIT 7-SEG DISPLAY";
      g.appendChild(st);
    } else if (m.id === "buzzer") {
      g.appendChild(svgEl("rect", { x, y, width: w, height: h, rx: 8, fill: "rgba(9,25,18,0.55)", stroke: "rgba(255,255,255,0.2)" }));
      const cx = x + 48;
      const cy = y + h / 2;
      g.appendChild(svgEl("circle", { cx, cy, r: 26, fill: "#181b22", stroke: "#475569", "stroke-width": 1.5, filter: "url(#compShadow)" }));
      g.appendChild(svgEl("circle", { cx, cy, r: 7, fill: "#090d14", stroke: "#64748b" }));
      // ULN2003 driver IC next to buzzer
      g.appendChild(svgEl("rect", { x: x + 92, y: y + 16, width: 44, height: 34, rx: 3, fill: "url(#icBody)", stroke: "#475569" }));
      const bt = svgEl("text", { x: x + 114, y: y + 36, "text-anchor": "middle", fill: "#cbd5e1", "font-size": 7.5, "font-family": "monospace" });
      bt.textContent = "BUZZER";
      g.appendChild(bt);
    } else if (m.id === "relay") {
      // Blue Songle-style Relay + green terminal block
      g.appendChild(svgEl("rect", { x, y, width: w, height: h, rx: 8, fill: "rgba(9,25,18,0.55)", stroke: "rgba(255,255,255,0.2)" }));
      g.appendChild(svgEl("rect", { x: x + 10, y: y + 12, width: 88, height: 64, rx: 4, fill: "#0d5bd9", stroke: "#60a5fa", "stroke-width": 1.2, filter: "url(#compShadow)" }));
      const rt = svgEl("text", { x: x + 54, y: y + 40, "text-anchor": "middle", fill: "#ffffff", "font-size": 9, "font-family": "monospace", "font-weight": 700 });
      rt.textContent = "RELAY 5V";
      g.appendChild(rt);
      g.appendChild(svgEl("rect", { x: x + 108, y: y + 16, width: 32, height: 56, rx: 3, fill: "#15803d", stroke: "#86efac", "stroke-width": 1 }));
      [0, 1, 2].forEach((s) => {
        g.appendChild(svgEl("circle", { cx: x + 124, cy: y + 26 + s * 17, r: 4.5, fill: "#cbd5e1" }));
      });
    } else if (m.id === "ds18b20") {
      g.appendChild(svgEl("rect", { x, y, width: w, height: h, rx: 6, fill: "rgba(9,25,18,0.6)", stroke: "rgba(255,255,255,0.2)" }));
      // TO-92 3-pin package
      g.appendChild(svgEl("rect", { x: x + 18, y: y + 14, width: 22, height: 24, rx: 8, fill: "#181b22", stroke: "#64748b", filter: "url(#compShadow)" }));
      [0, 1, 2].forEach((p) => g.appendChild(svgEl("circle", { cx: x + 22 + p * 7, cy: y + 42, r: 2, fill: "#f6d365" })));
      const t = svgEl("text", { x: x + 98, y: y + 32, "text-anchor": "middle", fill: "#e2e8f0", "font-size": 10.5, "font-family": "monospace", "font-weight": 700 });
      t.textContent = "DS18B20 温度";
      g.appendChild(t);
    } else if (m.id === "ds1302") {
      g.appendChild(svgEl("rect", { x, y, width: w, height: h, rx: 6, fill: "rgba(9,25,18,0.6)", stroke: "rgba(255,255,255,0.2)" }));
      g.appendChild(svgEl("rect", { x: x + 14, y: y + 14, width: 36, height: 34, rx: 3, fill: "url(#icBody)", stroke: "#475569" }));
      g.appendChild(svgEl("circle", { cx: x + 128, cy: y + 33, r: 17, fill: "#d1d5db", stroke: "#64748b", "stroke-width": 1.4 }));
      const t = svgEl("text", { x: x + 82, y: y + 36, "text-anchor": "middle", fill: "#e2e8f0", "font-size": 10, "font-family": "monospace", "font-weight": 700 });
      t.textContent = "DS1302";
      g.appendChild(t);
    } else if (m.id === "key") {
      g.appendChild(svgEl("rect", { x, y, width: w, height: h, rx: 8, fill: "rgba(9,25,18,0.65)", stroke: "rgba(255,255,255,0.22)" }));
      const labels = [
        ["S7", "S11", "S15", "S19"],
        ["S6", "S10", "S14", "S18"],
        ["S5", "S9", "S13", "S17"],
        ["S4", "S8", "S12", "S16"]
      ];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const kx = x + 14 + c * 44;
          const ky = y + 9 + r * 26;
          g.appendChild(svgEl("rect", { x: kx, y: ky, width: 34, height: 20, rx: 4, fill: "#e2e8f0", stroke: "#64748b", "stroke-width": 1 }));
          g.appendChild(svgEl("circle", { cx: kx + 10, cy: ky + 10, r: 4.5, fill: "#1e293b" }));
          const kLbl = svgEl("text", { x: kx + 24, y: ky + 12.5, "text-anchor": "middle", fill: "#334155", "font-size": 6.5, "font-family": "monospace", "font-weight": 700 });
          kLbl.textContent = labels[r][c];
          g.appendChild(kLbl);
        }
      }
      const kt = svgEl("text", { x: x + w / 2, y: y + h - 3, "text-anchor": "middle", fill: "rgba(255,255,255,0.75)", "font-size": 7.5, "font-family": "monospace" });
      kt.textContent = "4×4 MATRIX KEYPAD (S4–S19)";
      g.appendChild(kt);
    } else if (m.id === "eeprom") {
      g.appendChild(svgEl("rect", { x, y, width: w, height: h, rx: 8, fill: "rgba(9,25,18,0.6)", stroke: "rgba(255,255,255,0.2)" }));
      g.appendChild(svgEl("rect", { x: x + 46, y: y + 20, width: 70, height: 42, rx: 4, fill: "url(#icBody)", stroke: "#475569", filter: "url(#compShadow)" }));
      for (let p = 0; p < 4; p++) {
        g.appendChild(svgEl("rect", { x: x + 54 + p * 16, y: y + 14, width: 6, height: 6, fill: "#cbd5e1" }));
        g.appendChild(svgEl("rect", { x: x + 54 + p * 16, y: y + 62, width: 6, height: 6, fill: "#cbd5e1" }));
      }
      const et = svgEl("text", { x: x + w / 2, y: y + 45, "text-anchor": "middle", fill: "#e2e8f0", "font-size": 9.5, "font-family": "monospace", "font-weight": 700 });
      et.textContent = "AT24C02";
      g.appendChild(et);
      const et2 = svgEl("text", { x: x + w / 2, y: y + h - 10, "text-anchor": "middle", fill: "rgba(255,255,255,0.7)", "font-size": 8.5, "font-family": "monospace" });
      et2.textContent = "EEPROM 存储";
      g.appendChild(et2);
    } else if (m.id === "pcf8591") {
      g.appendChild(svgEl("rect", { x, y, width: w, height: h, rx: 8, fill: "rgba(9,25,18,0.6)", stroke: "rgba(255,255,255,0.2)" }));
      // PCF8591 16-pin IC
      g.appendChild(svgEl("rect", { x: x + 16, y: y + 20, width: 78, height: 44, rx: 4, fill: "url(#icBody)", stroke: "#475569", filter: "url(#compShadow)" }));
      const pt = svgEl("text", { x: x + 55, y: y + 46, "text-anchor": "middle", fill: "#e2e8f0", "font-size": 9.5, "font-family": "monospace", "font-weight": 700 });
      pt.textContent = "PCF8591";
      g.appendChild(pt);
      // Blue Rb2 Potentiometer
      g.appendChild(svgEl("rect", { x: x + 122, y: y + 18, width: 52, height: 52, rx: 6, fill: "#0284c7", stroke: "#7dd3fc", filter: "url(#compShadow)" }));
      g.appendChild(svgEl("circle", { cx: x + 148, cy: y + 44, r: 15, fill: "#e0f2fe" }));
      g.appendChild(svgEl("line", { x1: x + 140, y1: y + 44, x2: x + 156, y2: y + 44, stroke: "#0369a1", "stroke-width": 3 }));
      // Photoresistor symbol
      g.appendChild(svgEl("circle", { cx: x + 55, cy: y + 106, r: 16, fill: "#7c2d12", stroke: "#fdba74", "stroke-width": 1.4 }));
      const pt2 = svgEl("text", { x: x + 132, y: y + 110, "text-anchor": "middle", fill: "rgba(255,255,255,0.8)", "font-size": 9, "font-family": "monospace" });
      pt2.textContent = "Rb2 / 光敏 AD·DA";
      g.appendChild(pt2);
    }

    // Focus outline ring
    g.appendChild(svgEl("rect", {
      class: "pcb-focus-ring",
      x: x - 4,
      y: y - 4,
      width: w + 8,
      height: h + 8,
      rx: 10
    }));
  }

  function drawLeaderAndTag(m) {
    leaderGroup.innerHTML = "";
    const cx = m.coords.x + m.coords.w / 2;
    const isTopRow = m.coords.y < 80;
    const anchorY = isTopRow ? m.coords.y + m.coords.h : m.coords.y;
    const lineEndY = isTopRow ? anchorY + 18 : Math.max(20, anchorY - 18);

    leaderGroup.appendChild(svgEl("circle", { cx, cy: m.coords.y + m.coords.h / 2, r: 4, fill: "#64d2ff" }));
    leaderGroup.appendChild(svgEl("polyline", {
      points: `${cx},${anchorY} ${cx},${lineEndY} ${cx + 24},${lineEndY}`,
      fill: "none",
      stroke: "#64d2ff",
      "stroke-width": 1.6,
      "stroke-dasharray": "3 3"
    }));

    const pctX = (cx / 700) * 100;
    const pctY = (lineEndY / 440) * 100;
    hoverTag.style.left = `${pctX}%`;
    hoverTag.style.top = `${pctY}%`;
    hoverTag.style.transform = isTopRow ? "translate(-50%, 16%)" : "translate(-50%, -120%)";
    hoverTag.textContent = `${m.name} · ${m.category}`;
    hoverTag.classList.add("is-visible");
  }

  function updateInspector(id, isLockToggle = false) {
    const mod = modules.find((m) => m.id === id) || modules[0];
    if (isLockToggle) {
      lockedId = lockedId === mod.id ? null : mod.id;
    }
    activeId = lockedId || mod.id;
    const shown = modules.find((m) => m.id === activeId) || mod;

    // Smooth fade transition on inspector card
    detailBox.classList.add("is-swapping");
    setTimeout(() => {
      catEl.textContent = shown.category;
      titleEl.textContent = shown.name;
      descEl.textContent = shown.detail;
      detailBox.classList.remove("is-swapping");
    }, 90);

    lockBadge.textContent = lockedId ? "已锁定当前模块（再次点击可解锁）" : "悬停预览中 · 点击模块可锁定";
    lockBadge.classList.toggle("is-locked", Boolean(lockedId));

    svgGroup.querySelectorAll(".board-hotspot").forEach((g) => {
      g.classList.toggle("is-active", g.dataset.id === shown.id);
      g.classList.toggle("is-locked", g.dataset.id === lockedId);
    });
    chipsWrap.querySelectorAll(".board-chip").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.id === shown.id);
    });
    tableBody.querySelectorAll(".module-table-item").forEach((item) => {
      item.classList.toggle("is-active", item.dataset.id === shown.id);
    });

    drawLeaderAndTag(shown);
  }

  modules.forEach((m) => {
    const g = svgEl("g", { class: "board-hotspot" });
    g.dataset.id = m.id;
    renderComponentArtwork(g, m);

    g.addEventListener("mouseenter", () => {
      drawLeaderAndTag(m);
      if (!lockedId) updateInspector(m.id, false);
    });
    g.addEventListener("click", () => {
      if (lockedId && lockedId !== m.id) lockedId = null;
      updateInspector(m.id, true);
    });
    svgGroup.appendChild(g);

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "board-chip";
    chip.dataset.id = m.id;
    chip.textContent = m.name;
    chip.addEventListener("click", () => {
      if (lockedId && lockedId !== m.id) lockedId = null;
      updateInspector(m.id, true);
    });
    chipsWrap.appendChild(chip);

    if (m.id !== "mcu") {
      const btnItem = document.createElement("button");
      btnItem.type = "button";
      btnItem.className = "module-table-item";
      btnItem.dataset.id = m.id;
      btnItem.innerHTML = `<strong>${m.name}</strong><span>${m.summary}</span>`;
      btnItem.addEventListener("click", () => {
        if (lockedId && lockedId !== m.id) lockedId = null;
        updateInspector(m.id, true);
      });
      tableBody.appendChild(btnItem);
    }
  });

  // Subtle restrained mouse-tilt parallax on PCB stage
  if (!prefersReduced && boardStage && pcbWrap) {
    boardStage.addEventListener("mousemove", (e) => {
      const rect = boardStage.getBoundingClientRect();
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -3.2;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 3.8;
      pcbWrap.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    boardStage.addEventListener("mouseleave", () => {
      pcbWrap.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  updateInspector("mcu", false);
}

function triggerFadeSwap(el) {
  if (!el) return;
  el.classList.remove("fade-swap");
  void el.offsetWidth;
  el.classList.add("fade-swap");
}

/* --------------------------------------------------------------------------
   Section 06: C Module Switcher
   -------------------------------------------------------------------------- */
function initSection06CodeLab(cModules) {
  const sec06 = document.getElementById("sec-06");
  const tabs = Array.from(document.querySelectorAll("#cModuleTabs .module-tab"));
  const topoNodes = Array.from(document.querySelectorAll("#modTopology .mod-topo-node"));
  const glider = document.getElementById("cModuleGlider");
  const titleEl = document.getElementById("cModTitle");
  const descEl = document.getElementById("cModDesc");
  const codeEl = document.getElementById("cModCode");
  const copyBtn = document.getElementById("cModCopyBtn");

  // 1. Cursor-tracking Spotlight inside Section 06
  if (sec06 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    sec06.querySelectorAll("[data-spotlight]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
      });
    });
  }

  // 2. Interactive Temperature Threshold Comparison Simulator
  const slider = document.getElementById("sec06TempSlider");
  const readout = document.getElementById("sec06TempReadout");
  const presetBtns = Array.from(document.querySelectorAll("[data-temp-preset]"));
  const codeStdTemp = document.getElementById("codeStdTemp");
  const codeMcuTemp = document.getElementById("codeMcuTemp");
  const codeStdBranch = document.getElementById("codeStdBranch");
  const codeMcuBranch = document.getElementById("codeMcuBranch");
  const stdRuntimeText = document.getElementById("stdRuntimeText");
  const mcuRuntimeBar = document.getElementById("mcuRuntimeBar");
  const hwLedText = document.getElementById("hwLedText");
  const hwBuzzerText = document.getElementById("hwBuzzerText");

  function updateTempSim(val) {
    const temp = Number(val);
    const active = temp > 25;
    if (slider) slider.value = String(temp);
    if (readout) readout.textContent = `${temp}℃`;
    if (codeStdTemp) codeStdTemp.textContent = String(temp);
    if (codeMcuTemp) codeMcuTemp.textContent = String(temp);

    presetBtns.forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.tempPreset) === temp);
    });

    if (codeStdBranch) {
      codeStdBranch.style.opacity = active ? "1" : "0.45";
    }
    if (codeMcuBranch) {
      codeMcuBranch.style.opacity = active ? "1" : "0.45";
    }
    if (stdRuntimeText) {
      stdRuntimeText.textContent = active ? "> Temp High!" : "> (未超过 25℃，无打印输出)";
      stdRuntimeText.style.color = active ? "#67e8f9" : "#64748b";
    }
    if (mcuRuntimeBar) {
      mcuRuntimeBar.classList.toggle("is-triggered", active);
    }
    if (hwLedText) {
      hwLedText.textContent = active ? "LED1 点亮" : "LED1 熄灭";
    }
    if (hwBuzzerText) {
      hwBuzzerText.textContent = active ? "蜂鸣器提示音" : "蜂鸣器待机";
    }
  }

  if (slider) {
    slider.addEventListener("input", () => updateTempSim(slider.value));
  }
  presetBtns.forEach((b) => {
    b.addEventListener("click", () => updateTempSim(b.dataset.tempPreset));
  });
  updateTempSim(28);

  // 3. Modular Thinking IDE Switcher with Sliding Glider & Line Numbers
  function syncGlider(activeTab) {
    if (!glider || !activeTab) return;
    glider.style.transform = `translateY(${activeTab.offsetTop}px)`;
    glider.style.height = `${activeTab.offsetHeight}px`;
  }

  function formatNumberedLines(htmlCode) {
    return htmlCode
      .split("\n")
      .map((line) => `<span class="code-line">${line || " "}</span>`)
      .join("");
  }

  function renderMod(key) {
    const mod = cModules[key];
    if (!mod) return;
    titleEl.textContent = mod.title;
    descEl.textContent = mod.desc;
    codeEl.innerHTML = formatNumberedLines(mod.code);
    triggerFadeSwap(codeEl);

    let activeTabEl = null;
    tabs.forEach((t) => {
      const isMatch = t.dataset.mod === key;
      t.classList.toggle("is-active", isMatch);
      if (isMatch) activeTabEl = t;
    });
    topoNodes.forEach((n) => {
      n.classList.toggle("is-active", n.dataset.modTarget === key);
    });
    syncGlider(activeTabEl);
  }

  tabs.forEach((t) => t.addEventListener("click", () => renderMod(t.dataset.mod)));
  topoNodes.forEach((n) => n.addEventListener("click", () => renderMod(n.dataset.modTarget)));

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const plain = codeEl ? codeEl.innerText : "";
      try {
        await navigator.clipboard.writeText(plain);
        copyBtn.textContent = "已复制 ✓";
        setTimeout(() => { copyBtn.textContent = "复制代码"; }, 1400);
      } catch (_) {
        copyBtn.textContent = "已选中";
        setTimeout(() => { copyBtn.textContent = "复制代码"; }, 1200);
      }
    });
  }

  window.addEventListener("resize", () => {
    const activeTab = tabs.find((t) => t.classList.contains("is-active"));
    syncGlider(activeTab);
  });

  renderMod("led");
  requestAnimationFrame(() => {
    const activeTab = tabs.find((t) => t.classList.contains("is-active"));
    syncGlider(activeTab);
  });
}

const KEIL_ICON_SVG = `<svg viewBox="0 0 64 64" aria-hidden="true">
  <rect x="2" y="2" width="60" height="60" rx="12" fill="#1e5622" stroke="#2f7a34" stroke-width="2" />
  <polygon points="10,11 54,11 32,53" fill="#ffffff" />
  <text x="32" y="34" text-anchor="middle" fill="#1e5622" font-size="25" font-weight="800" font-family="sans-serif">μ</text>
  <text x="48" y="54" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800" font-family="sans-serif">5</text>
</svg>`;

const STC_ISP_ICON_SVG = `<svg viewBox="0 0 64 64" aria-hidden="true">
  <rect x="2" y="2" width="60" height="60" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
  <path d="M10 14 H36 L48 26 V50" fill="none" stroke="#e11d48" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M10 23 H32 L41 32 V50" fill="none" stroke="#e11d48" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M10 32 H28 L34 38 V50" fill="none" stroke="#e11d48" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M10 42 H22 L26 46 V52" fill="none" stroke="#0284c7" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M10 49 H18 L20 52" fill="none" stroke="#2563eb" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;

/* --------------------------------------------------------------------------
   Section 07: Software Switcher (Keil uVision & STC-ISP)
   -------------------------------------------------------------------------- */
function initSection07Software(tools) {
  const tabs = document.querySelectorAll(".software-tab");
  const winTitle = document.getElementById("swWindowTitle");
  const chromeIcon = document.getElementById("swChromeIcon");
  const iconHost = document.getElementById("swIconHost");
  const badge = document.getElementById("swBadge");
  const visualBody = document.getElementById("swVisualBody");
  const nameEl = document.getElementById("swName");
  const roleEl = document.getElementById("swRole");
  const featuresEl = document.getElementById("swFeatures");
  const noteEl = document.getElementById("swNote");

  function renderSoftware(key) {
    const sw = tools[key];
    if (!sw) return;
    const iconSvg = key === "keil" ? KEIL_ICON_SVG : STC_ISP_ICON_SVG;
    tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.sw === key));
    winTitle.textContent = sw.windowTitle;
    if (chromeIcon) chromeIcon.innerHTML = iconSvg;
    if (iconHost) iconHost.innerHTML = iconSvg;
    badge.textContent = sw.badge;
    nameEl.textContent = sw.name;
    roleEl.textContent = sw.role;
    noteEl.innerHTML = `<strong>概念区分：</strong>${sw.note}`;
    featuresEl.innerHTML = sw.features
      .map((f) => `<li><span class="software-features__dot"></span><span>${f}</span></li>`)
      .join("");

    if (key === "keil") {
      visualBody.innerHTML = `
        <div style="display:grid;grid-template-columns:150px 1fr;gap:14px;">
          <div style="background:rgba(255,255,255,0.04);padding:12px;border-radius:10px;">
            <div style="color:#64d2ff;margin-bottom:8px;">Project Workspace</div>
            <div>├─ main.c</div>
            <div>├─ led.c</div>
            <div>├─ key.c</div>
            <div>└─ display.c</div>
          </div>
          <div style="background:rgba(255,255,255,0.03);padding:12px;border-radius:10px;">
            <div style="color:#9ca3af;">// Build Output</div>
            <div>compiling main.c...</div>
            <div>linking...</div>
            <div style="color:#30d158;margin-top:6px;">creating hex file from "Lanqiao_Demo"...</div>
            <div style="color:#30d158;">"Lanqiao_Demo" - 0 Error(s), 0 Warning(s).</div>
          </div>
        </div>`;
    } else {
      visualBody.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div style="background:rgba(255,255,255,0.04);padding:12px;border-radius:10px;">
            <div style="color:#64d2ff;">1. 芯片型号</div>
            <div style="margin:4px 0 10px;color:#fff;">IAP15F2K61S2</div>
            <div style="color:#64d2ff;">2. 串口端口</div>
            <div style="margin-top:4px;color:#fff;">USB-SERIAL CH340 (COM3)</div>
          </div>
          <div style="background:rgba(255,255,255,0.04);padding:12px;border-radius:10px;">
            <div style="color:#64d2ff;">3. 程序文件</div>
            <div style="margin:4px 0 10px;color:#fff;">Lanqiao_Demo.hex</div>
            <div style="color:#30d158;">[下载/编程] → 正在握手... 成功！</div>
          </div>
        </div>`;
    }
    triggerFadeSwap(visualBody);
    triggerFadeSwap(featuresEl);
  }

  tabs.forEach((t) => t.addEventListener("click", () => renderSoftware(t.dataset.sw)));
  renderSoftware("keil");
}

/* --------------------------------------------------------------------------
   Section 08: Connected Bus Flashing Pipeline & Simulator
   -------------------------------------------------------------------------- */
function initSection08Flashing(steps) {
  const flowWrap = document.getElementById("flashFlow");
  const railFill = document.getElementById("busRailFill");
  const labelEl = document.getElementById("flashStepLabel");
  const titleEl = document.getElementById("flashStepTitle");
  const detailEl = document.getElementById("flashStepDetail");
  const simBtn = document.getElementById("simulateFlashBtn");
  const statusEl = document.getElementById("flashStatusText");

  function selectStep(id) {
    const idx = steps.findIndex((item) => item.id === id);
    const s = idx >= 0 ? steps[idx] : steps[2];
    const activeIdx = idx >= 0 ? idx : 2;

    labelEl.textContent = `STEP ${s.step}${s.id === "hex" ? " · 核心桥梁" : ""}`;
    titleEl.textContent = s.title;
    detailEl.textContent = s.detail;
    triggerFadeSwap(titleEl.parentElement);

    if (railFill) {
      railFill.style.width = `${(activeIdx / (steps.length - 1)) * 100}%`;
    }

    flowWrap.querySelectorAll(".bus-node").forEach((n) => {
      n.classList.toggle("is-active", n.dataset.id === s.id);
    });
  }

  steps.forEach((s) => {
    const node = document.createElement("button");
    node.type = "button";
    node.className = "bus-node" + (s.id === "hex" ? " bus-node--hex" : "");
    node.dataset.id = s.id;
    let circleContent = s.step;
    if (s.id === "compile") circleContent = KEIL_ICON_SVG;
    if (s.id === "download") circleContent = STC_ISP_ICON_SVG;

    node.innerHTML = `
      <div class="bus-node__circle">${circleContent}</div>
      <div class="bus-node__title">${s.title}</div>
      <div class="bus-node__short">${s.short}</div>
    `;
    node.addEventListener("click", () => selectStep(s.id));
    flowWrap.appendChild(node);
  });

  selectStep("hex");

  let running = false;
  simBtn.addEventListener("click", () => {
    if (running) return;
    running = true;
    statusEl.textContent = "正在执行烧录流程...";
    const nodes = Array.from(flowWrap.querySelectorAll(".bus-node"));
    nodes.forEach((n) => n.classList.remove("is-flashing"));

    steps.forEach((s, i) => {
      setTimeout(() => {
        selectStep(s.id);
        nodes[i].classList.add("is-flashing");
        if (i === steps.length - 1) {
          statusEl.textContent = "✓ 烧录完成，单片机已开始运行新程序";
          running = false;
        }
      }, i * 480);
    });
  });
}

/* --------------------------------------------------------------------------
   Section 09: Exam Prompt Highlight Toggle
   -------------------------------------------------------------------------- */
function initSection09ExamHighlight() {
  const btn = document.getElementById("toggleExamHighlight");
  const spans = document.querySelectorAll("#examPromptSample .exam-hl");
  let active = true;

  function apply() {
    spans.forEach((sp) => {
      sp.style.background = active ? "rgba(0, 113, 227, 0.14)" : "transparent";
      sp.style.color = active ? "#005bb5" : "inherit";
      sp.style.fontWeight = active ? "700" : "600";
      sp.style.padding = active ? "2px 6px" : "0";
      sp.style.borderRadius = "6px";
    });
    btn.classList.toggle("is-active", active);
  }

  btn.addEventListener("click", () => {
    active = !active;
    apply();
  });
  apply();
}

/* --------------------------------------------------------------------------
   Section 11: Annual Competition Roadmap Selector
   -------------------------------------------------------------------------- */
function initSection11Timeline(stages) {
  const track = document.getElementById("timelineTrack");
  const tagEl = document.getElementById("tlTag");
  const titleEl = document.getElementById("tlTitle");
  const tasksEl = document.getElementById("tlTasks");
  const outcomeEl = document.getElementById("tlOutcome");

  function selectStage(id) {
    const st = stages.find((item) => item.id === id) || stages[0];
    tagEl.textContent = st.tag;
    titleEl.textContent = `${st.date}｜${st.name}`;
    outcomeEl.textContent = st.outcome;
    tasksEl.innerHTML = st.tasks
      .map((t) => `<li><span class="software-features__dot"></span><span>${t}</span></li>`)
      .join("");
    triggerFadeSwap(document.getElementById("timelineDetail"));
    track.querySelectorAll(".roadmap-node").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.id === st.id);
    });
  }

  stages.forEach((st) => {
    const btn = document.createElement("button");
    btn.type = "button";
    let cls = "roadmap-node";
    if (st.kind === "event") cls += " roadmap-node--event";
    if (st.kind === "event-final") cls += " roadmap-node--final";
    btn.className = cls;
    btn.dataset.id = st.id;
    btn.innerHTML = `
      <span class="roadmap-node__badge">${st.kindLabel}</span>
      <div>
        <div class="roadmap-node__date">${st.date}</div>
        <div class="roadmap-node__name">${st.name}</div>
      </div>
    `;
    btn.addEventListener("click", () => selectStage(st.id));
    track.appendChild(btn);
  });

  selectStage("p5");
}

/* --------------------------------------------------------------------------
   Restrained Scroll Parallax on Hero Ambient Glow
   -------------------------------------------------------------------------- */
function initHeroParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hero = document.getElementById("sec-01");
  const circuit = hero ? hero.querySelector(".hero__circuit-svg") : null;
  if (!hero || !circuit) return;

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        circuit.style.transform = `translateY(${(y * 0.14).toFixed(1)}px)`;
      }
      ticking = false;
    });
  }, { passive: true });
}
