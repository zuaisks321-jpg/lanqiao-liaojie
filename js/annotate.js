// Fullscreen toggle & Document-Anchored Classroom Annotation Engine
// Supports: Pen (钢笔), Highlighter (荧光笔), Vanishing Pen (瞬间笔), Eraser (橡皮擦), Colors, Sizes, Undo, Clear

document.addEventListener("DOMContentLoaded", () => {
  initFullscreenController();
  initAnnotationController();
});

/* --------------------------------------------------------------------------
   1. Fullscreen Mode Controller
   -------------------------------------------------------------------------- */
function initFullscreenController() {
  const btn = document.getElementById("toggleFullscreenBtn");
  if (!btn) return;

  const labelEl = btn.querySelector(".btn-label-sm");
  const enterIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>`;
  const exitIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>`;

  function isFs() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function syncUI() {
    const active = isFs();
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-label", active ? "退出全屏模式" : "进入全屏模式");
    btn.title = active ? "退出全屏模式 (Esc)" : "进入全屏模式";
    const iconWrap = btn.querySelector(".fs-icon-slot");
    if (iconWrap) iconWrap.innerHTML = active ? exitIcon : enterIcon;
    if (labelEl) labelEl.textContent = active ? "退出全屏" : "全屏";
  }

  btn.addEventListener("click", async () => {
    try {
      if (!isFs()) {
        const el = document.documentElement;
        if (el.requestFullscreen) await el.requestFullscreen();
        else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
      } else {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
      }
    } catch (_) {
      // Graceful fallback if embedded iframe restricts Fullscreen API
      syncUI();
    }
  });

  document.addEventListener("fullscreenchange", syncUI);
  document.addEventListener("webkitfullscreenchange", syncUI);
  syncUI();
}

/* --------------------------------------------------------------------------
   2. Classroom Screen Annotation Controller
   -------------------------------------------------------------------------- */
function initAnnotationController() {
  const toggleBtn = document.getElementById("toggleAnnotateBtn");
  const canvas = document.getElementById("annoCanvas");
  const toolbar = document.getElementById("annoToolbar");
  if (!toggleBtn || !canvas || !toolbar) return;

  const ctx = canvas.getContext("2d");
  const toolBtns = Array.from(toolbar.querySelectorAll("[data-anno-tool]"));
  const colorBtns = Array.from(toolbar.querySelectorAll("[data-anno-color]"));
  const sizePresets = Array.from(toolbar.querySelectorAll("[data-anno-size]"));
  const sizeSlider = document.getElementById("annoSizeRange");
  const sizePreview = document.getElementById("annoSizePreview");
  const sizeValueEl = document.getElementById("annoSizeValue");
  const modeSwitchBtn = document.getElementById("annoModeSwitch");
  const visibilityBtn = document.getElementById("annoVisibilityBtn");
  const undoBtn = document.getElementById("annoUndoBtn");
  const clearBtn = document.getElementById("annoClearBtn");
  const closeBtn = document.getElementById("annoCloseBtn");

  // State
  let toolbarOpen = false;
  let drawActive = false;
  let annotationsVisible = true;
  let currentTool = "pen"; // 'pen' | 'highlighter' | 'vanish' | 'eraser'
  let currentColor = "#ff3b30";
  let currentSize = 5;

  let strokes = [];
  let undoStack = [];
  let activeStroke = null;
  let isPointerDown = false;
  let vanishLoopId = null;

  const VANISH_HOLD_MS = 1600;
  const VANISH_FADE_MS = 900;

  function cloneStrokes(list) {
    return list.map((s) => ({
      ...s,
      points: s.points.map((p) => ({ x: p.x, y: p.y }))
    }));
  }

  function pushUndo() {
    undoStack.push(cloneStrokes(strokes));
    if (undoStack.length > 40) undoStack.shift();
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }

  function getStrokeWidth(s) {
    if (s.tool === "highlighter") return s.width * 2.8;
    if (s.tool === "vanish") return s.width * 1.15;
    return s.width;
  }

  function drawSingleStroke(s, alphaMultiplier = 1) {
    if (!s.points || s.points.length === 0) return;
    const scrollY = window.scrollY;
    const w = getStrokeWidth(s);

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = w;
    ctx.strokeStyle = s.color;
    ctx.fillStyle = s.color;

    if (s.tool === "highlighter") {
      ctx.globalAlpha = 0.34 * alphaMultiplier;
    } else if (s.tool === "vanish") {
      ctx.globalAlpha = alphaMultiplier;
      ctx.shadowColor = s.color;
      ctx.shadowBlur = 10;
    } else {
      ctx.globalAlpha = 0.96 * alphaMultiplier;
    }

    const pts = s.points;
    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0].x, pts[0].y - scrollY, w / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y - scrollY);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) / 2;
      const my = (pts[i].y + pts[i + 1].y) / 2 - scrollY;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y - scrollY, mx, my);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y - scrollY);
    ctx.stroke();
    ctx.restore();
  }

  function render() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    if (!annotationsVisible) return;

    const now = performance.now();
    let hasVanishing = false;

    // Prune expired vanishing strokes
    strokes = strokes.filter((s) => {
      if (s.tool !== "vanish" || s.isDrawing) return true;
      const age = now - s.finishedAt;
      return age < VANISH_HOLD_MS + VANISH_FADE_MS;
    });

    for (const s of strokes) {
      let alpha = 1;
      if (s.tool === "vanish") {
        hasVanishing = true;
        if (!s.isDrawing) {
          const age = now - s.finishedAt;
          if (age > VANISH_HOLD_MS) {
            alpha = Math.max(0, 1 - (age - VANISH_HOLD_MS) / VANISH_FADE_MS);
          }
        }
      }
      drawSingleStroke(s, alpha);
    }

    if (hasVanishing) {
      if (!vanishLoopId) {
        vanishLoopId = requestAnimationFrame(() => {
          vanishLoopId = null;
          render();
        });
      }
    }
  }

  function distToSegmentSq(px, py, a, b) {
    const abx = b.x - a.x;
    const aby = b.y - a.y;
    const lenSq = abx * abx + aby * aby;
    if (lenSq === 0) {
      const dx = px - a.x;
      const dy = py - a.y;
      return dx * dx + dy * dy;
    }
    const t = Math.max(0, Math.min(1, ((px - a.x) * abx + (py - a.y) * aby) / lenSq));
    const cx = a.x + t * abx;
    const cy = a.y + t * aby;
    const dx = px - cx;
    const dy = py - cy;
    return dx * dx + dy * dy;
  }

  // Partial vector eraser: splits intersected strokes cleanly around eraser radius
  function eraseAt(docX, docY) {
    const radius = Math.max(12, currentSize * 1.8);
    const rSq = radius * radius;
    const next = [];
    let changed = false;

    for (const s of strokes) {
      const pts = s.points;
      let segment = [];
      let strokeTouched = false;

      for (let i = 0; i < pts.length; i++) {
        const dx = pts[i].x - docX;
        const dy = pts[i].y - docY;
        const hitVertex = dx * dx + dy * dy <= rSq;
        const hitPrevSeg = i > 0 && distToSegmentSq(docX, docY, pts[i - 1], pts[i]) <= rSq;

        if (hitVertex) {
          strokeTouched = true;
          changed = true;
          if (segment.length > 0) {
            next.push({ ...s, points: segment });
            segment = [];
          }
        } else if (hitPrevSeg) {
          strokeTouched = true;
          changed = true;
          if (segment.length > 0) {
            next.push({ ...s, points: segment });
            segment = [pts[i]];
          } else {
            segment.push(pts[i]);
          }
        } else {
          segment.push(pts[i]);
        }
      }

      if (!strokeTouched) {
        next.push(s);
      } else if (segment.length > 0) {
        next.push({ ...s, points: segment });
      }
    }

    if (changed) {
      strokes = next;
      render();
    }
    return changed;
  }

  function syncToolbarUI() {
    toggleBtn.classList.toggle("is-active", toolbarOpen);
    toolbar.classList.toggle("is-open", toolbarOpen);
    toolbar.setAttribute("aria-hidden", String(!toolbarOpen));

    const canDraw = toolbarOpen && drawActive;
    canvas.classList.toggle("is-drawing", canDraw);
    canvas.classList.toggle("is-eraser", canDraw && currentTool === "eraser");

    toolBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.annoTool === currentTool));
    colorBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.annoColor === currentColor));
    sizePresets.forEach((b) => b.classList.toggle("is-active", Number(b.dataset.annoSize) === currentSize));

    if (sizeSlider) sizeSlider.value = String(currentSize);
    if (sizeValueEl) sizeValueEl.textContent = `${currentSize}px`;
    if (sizePreview) {
      const previewDim = Math.max(4, Math.min(22, currentSize));
      sizePreview.style.width = `${previewDim}px`;
      sizePreview.style.height = `${previewDim}px`;
      sizePreview.style.background = currentTool === "eraser" ? "#94a3b8" : currentColor;
      sizePreview.style.opacity = currentTool === "highlighter" ? "0.45" : "1";
    }

    if (modeSwitchBtn) {
      modeSwitchBtn.classList.toggle("is-active", drawActive);
      modeSwitchBtn.textContent = drawActive ? "标注中（点击切换浏览）" : "浏览中（点击继续画）";
    }

    if (visibilityBtn) {
      visibilityBtn.classList.toggle("is-active", !annotationsVisible);
      visibilityBtn.textContent = annotationsVisible ? "隐藏笔迹" : "显示笔迹";
    }
  }

  // Pointer Events on Canvas
  let eraseUndoSaved = false;

  canvas.addEventListener("pointerdown", (e) => {
    if (!toolbarOpen || !drawActive) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (_) {}
    isPointerDown = true;

    const docX = e.clientX;
    const docY = e.clientY + window.scrollY;

    if (currentTool === "eraser") {
      eraseUndoSaved = false;
      pushUndo();
      eraseUndoSaved = true;
      eraseAt(docX, docY);
      return;
    }

    if (!annotationsVisible) {
      annotationsVisible = true;
      syncToolbarUI();
    }

    pushUndo();
    activeStroke = {
      tool: currentTool,
      color: currentColor,
      width: currentSize,
      points: [{ x: docX, y: docY }],
      isDrawing: true,
      finishedAt: performance.now()
    };
    strokes.push(activeStroke);
    render();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isPointerDown) return;
    const docX = e.clientX;
    const docY = e.clientY + window.scrollY;

    if (currentTool === "eraser") {
      eraseAt(docX, docY);
      return;
    }

    if (!activeStroke) return;
    const last = activeStroke.points[activeStroke.points.length - 1];
    const dist = Math.hypot(docX - last.x, docY - last.y);
    if (dist >= 2) {
      activeStroke.points.push({ x: docX, y: docY });
      render();
    }
  });

  function finishPointer() {
    if (!isPointerDown) return;
    isPointerDown = false;
    if (activeStroke) {
      activeStroke.isDrawing = false;
      activeStroke.finishedAt = performance.now();
      activeStroke = null;
      render();
    }
    eraseUndoSaved = false;
  }

  canvas.addEventListener("pointerup", finishPointer);
  canvas.addEventListener("pointercancel", finishPointer);

  // Toolbar Actions
  toggleBtn.addEventListener("click", () => {
    toolbarOpen = !toolbarOpen;
    drawActive = toolbarOpen;
    syncToolbarUI();
  });

  closeBtn.addEventListener("click", () => {
    toolbarOpen = false;
    drawActive = false;
    syncToolbarUI();
  });

  toolBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTool = btn.dataset.annoTool;
      drawActive = true;
      // Default highlighter to warm yellow if currently dark ink, for immediate readability
      if (currentTool === "highlighter" && (currentColor === "#1d1d1f" || currentColor === "#ffffff")) {
        currentColor = "#facc15";
      }
      syncToolbarUI();
    });
  });

  colorBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentColor = btn.dataset.annoColor;
      if (currentTool === "eraser") currentTool = "pen";
      drawActive = true;
      syncToolbarUI();
    });
  });

  sizePresets.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSize = Number(btn.dataset.annoSize) || 5;
      syncToolbarUI();
    });
  });

  if (sizeSlider) {
    sizeSlider.addEventListener("input", () => {
      currentSize = Number(sizeSlider.value) || 5;
      syncToolbarUI();
    });
  }

  if (modeSwitchBtn) {
    modeSwitchBtn.addEventListener("click", () => {
      drawActive = !drawActive;
      syncToolbarUI();
    });
  }

  if (visibilityBtn) {
    visibilityBtn.addEventListener("click", () => {
      annotationsVisible = !annotationsVisible;
      syncToolbarUI();
      render();
    });
  }

  undoBtn.addEventListener("click", () => {
    if (undoStack.length === 0) return;
    strokes = undoStack.pop();
    render();
  });

  clearBtn.addEventListener("click", () => {
    if (strokes.length === 0) return;
    pushUndo();
    strokes = [];
    render();
  });

  // Keyboard Ctrl+Z shortcut while annotating
  document.addEventListener("keydown", (e) => {
    if (toolbarOpen && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (undoStack.length > 0) {
        strokes = undoStack.pop();
        render();
      }
    }
  });

  // Re-render on scroll / resize so document-anchored strokes stay aligned
  let scrollRaf = null;
  window.addEventListener(
    "scroll",
    () => {
      if (strokes.length === 0) return;
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        render();
      });
    },
    { passive: true }
  );

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  syncToolbarUI();
}
