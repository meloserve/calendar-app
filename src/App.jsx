
import { useEffect, useRef } from "react";

import {
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Calendar from "./pages/Calendar";
import Capacity from "./pages/Capacity";
import Settings from "./pages/Settings";

function App() {
  const navigate = useNavigate();
  const cursorRef = useRef(null);

  // Common Motion
  useEffect(() => {
    const isDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isDesktop || reducedMotion) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    document.body.classList.add("motion-enabled");

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let animationId;
    let activeMagnet = null;

    // Mouse position + Magnet
const handleMouseMove = (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;

  cursor.style.opacity = "1";

  const target = event.target;
  const magnet =
    target instanceof Element
      ? target.closest("[data-magnet]")
      : null;

  if (activeMagnet && activeMagnet !== magnet) {
    activeMagnet.style.transform = "";
  }

  activeMagnet = magnet;

  if (magnet) {
    const rect = magnet.getBoundingClientRect();

    const offsetX =
      (event.clientX - (rect.left + rect.width / 2)) * 0.2;

    const offsetY =
      (event.clientY - (rect.top + rect.height / 2)) * 0.2;

    magnet.style.transform =
      `translate(${offsetX}px, ${offsetY}px)`;
  }
};

    // Cursor hover
    const handleMouseOver = (event) => {
      if (event.target.closest("a, button, [data-cursor-hover]")) {
        cursor.classList.add("is-hover");
      }
    };

    const handleMouseOut = (event) => {
      if (event.target.closest("a, button, [data-cursor-hover]")) {
        if (
          !event.relatedTarget?.closest(
            "a, button, [data-cursor-hover]"
          )
        ) {
          cursor.classList.remove("is-hover");
        }
      }
    };

    const handleMouseLeave = () => {
      cursor.style.opacity = "0";
    };

    // Animation loop
    const animate = () => {
      currentX += (mouseX - currentX) * 0.12;
      currentY += (mouseY - currentY) * 0.12;

      cursor.style.left = `${currentX}px`;
      cursor.style.top = `${currentY}px`;

      animationId = requestAnimationFrame(animate);
    };

    // Fade-in
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const observeFadeElements = () => {
      document.querySelectorAll(".fade:not(.show)").forEach((element) => {
        fadeObserver.observe(element);
      });
    };

    observeFadeElements();

    // Observe elements added by page navigation
    const mutationObserver = new MutationObserver(observeFadeElements);

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    document.addEventListener("pointermove", handleMouseMove);
    document.addEventListener("pointerover", handleMouseOver);
    document.addEventListener("pointerout", handleMouseOut);
    document.addEventListener("pointerleave", handleMouseLeave);

    animate();

    return () => {
      cancelAnimationFrame(animationId);

      document.body.classList.remove("motion-enabled");

      document.removeEventListener("pointermove", handleMouseMove);
      document.removeEventListener("pointerover", handleMouseOver);
      document.removeEventListener("pointerout", handleMouseOut);
      document.removeEventListener("pointerleave", handleMouseLeave);

      fadeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const handleNavigate = (page) => {
    const paths = {
      dashboard: "/",
      calendar: "/calendar",
      capacity: "/capacity",
      settings: "/settings",
    };

    navigate(paths[page] || "/");
  };

  return (
    <>
      <div className="custom-cursor" ref={cursorRef} />

      <Routes>
        <Route path="/" element={<Dashboard onNavigate={handleNavigate} />} />
        <Route path="/calendar" element={<Calendar onNavigate={handleNavigate} />} />
        <Route path="/capacity" element={<Capacity onNavigate={handleNavigate} />} />
        <Route path="/settings" element={<Settings onNavigate={handleNavigate} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
