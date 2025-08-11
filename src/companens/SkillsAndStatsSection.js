import React, { useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useTranslation } from "react-i18next";
export default function SkillsAndStatsSection() {
  const { t } = useTranslation();
  const skills = t("skills", { returnObjects: true });
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const counters = [
    { id: "revenue", value: 5000, label: "Sample Headline" },
    { id: "growth", value: 60, label: "Sample Headline" },
    { id: "orders", value: 100, label: "Sample Headline" },
    { id: "clients", value: 1230, label: "Sample Headline" },
  ];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mt-4">
            <h2 className="fw-bold fs-1 text-success">
              {t(skills[0].experience)}
            </h2>
            <p className="mt-3">{t(skills[0].title)}</p>
            <p className="fw-semibold mt-4">
              {t(skills[0].value)} <span className="text-success">90%</span> 
            </p>
          </div>

          <div className="col-lg-6 ">
            <div className="p-4  rounded ">
              <div className="row mt-4 g-4 ">
                {counters.map((c) => (
                  <div className="col-6" key={c.id}>
                    <StatCounter
                      id={c.id}
                      value={c.value}
                      label={c.label}
                      start={visible}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCounter({ id, value, label, start }) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(null);
  const startTimeRef = useRef(null);
  const duration = 1600;

  useEffect(() => {
    if (!start) return;
    const step = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = Math.min(
        (timestamp - startTimeRef.current) / duration,
        1
      );
      const eased = easeOutCubic(progress);
      const current = Math.floor(eased * value);
      setDisplay(current);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      startTimeRef.current = null;
    };
  }, [start, value]);

  const formatted = display >= 1000 ? display.toLocaleString() : display;

  return (
    <div className="bg-success p-3 rounded text-center text-white">
      <div className="fs-3 fw-bold">{formatted}</div>
      <div className=" small">{label}</div>
    </div>
  );
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}
