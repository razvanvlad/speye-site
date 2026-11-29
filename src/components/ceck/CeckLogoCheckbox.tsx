/*
 * From Uiverse.io by chase2k25 - https://uiverse.io/chase2k25/nice-grasshopper-13
 * MIT License, Copyright (c) chase2k25 (chandu.exe)
 */
"use client";

import React, { useId } from "react";
import "./CeckLogoCheckbox.css";

const PARTICLES = [
  { left: "10%", delay: "0s", bit: "1" },
  { left: "30%", delay: "-0.2s", bit: "0" },
  { left: "50%", delay: "-0.4s", bit: "1" },
  { left: "70%", delay: "-0.6s", bit: "0" },
  { left: "90%", delay: "-0.8s", bit: "1" },
];

export default function CeckLogoCheckbox({ label = "ceck.app" }: { label?: string }) {
  const id = useId();

  return (
    <div className="ceck-logo-cb-slot">
      <div className="ceck-logo-cb">
        <input className="ceck-logo-cb__input" id={id} type="checkbox" />
        <label className="ceck-logo-cb__label" htmlFor={id} aria-label={label}>
          <span className="ceck-logo-cb__checkmark" />
          <div className="ceck-logo-cb__grid-bg" />
          <div className="ceck-logo-cb__glitch-h" />
          <div className="ceck-logo-cb__glitch-v" />
          <div className="ceck-logo-cb__particles">
            {PARTICLES.map((p) => (
              <span
                key={p.left}
                className="ceck-logo-cb__particle"
                style={{ left: p.left, animationDelay: p.delay }}
              >
                {p.bit}
              </span>
            ))}
          </div>
        </label>
      </div>
    </div>
  );
}
