"use client";

import Image from "next/image";
import { ArrowDownRight, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { features } from "./feature-catalog";
import { featureGroups } from "./feature-groups";
import { FeaturePreview, featurePreviews } from "./feature-preview";

const categoryArt: Record<string, string> = {
  "student-administration": "/images/module-administration-ink.jpg",
  academics: "/images/module-learning-ink.jpg",
  "finance-operations": "/images/module-finance-ink.jpg",
  "communication-reports": "/images/module-communication-ink.jpg",
};

function FeatureRow({ feature }: { feature: (typeof features)[number] }) {
  const [open, setOpen] = useState(false);
  const [replay, setReplay] = useState(0);
  const Icon = featurePreviews[feature.preview].icon;

  return (
    <details id={`feature-${feature.preview}`} className="feature-directory-row" name="erp-module-preview" onToggle={event => setOpen(event.currentTarget.open)}>
      <summary>
        <Icon className="feature-row-icon" size={19} aria-hidden="true" />
        <span><strong>{feature.title}</strong><span className="feature-row-description">{feature.text}</span></span>
        <span className="feature-row-toggle" aria-hidden="true" />
      </summary>
      {open && (
        <div className="feature-row-preview">
          <div className="feature-row-preview-bar">
            <span>Illustrative preview</span>
            <button type="button" onClick={() => setReplay(value => value + 1)} aria-label={`Replay ${feature.title} animation`}>
              <RotateCcw size={15} aria-hidden="true" /> Replay
            </button>
          </div>
          <FeaturePreview key={replay} kind={feature.preview} />
        </div>
      )}
    </details>
  );
}

export function FeatureDirectory() {
  useEffect(() => {
    const openLinkedFeature = () => {
      const id = window.location.hash.slice(1);
      if (!id.startsWith("feature-")) return;
      const row = document.getElementById(id);
      if (row instanceof HTMLDetailsElement && row.classList.contains("feature-directory-row")) row.open = true;
    };
    openLinkedFeature();
    window.addEventListener("hashchange", openLinkedFeature);
    return () => window.removeEventListener("hashchange", openLinkedFeature);
  }, []);

  return (
    <section id="module-directory" className="features-directory features-page-shell" aria-labelledby="module-directory-title">
      <div className="feature-directory-index">
        <h2 id="module-directory-title">Find the tools your team needs.</h2>
        <nav aria-label="Feature categories">
          {featureGroups.map(({ id, title, icon: Icon }) => (
            <a key={id} href={`#${id}`}><Icon size={16} aria-hidden="true" />{title}<ArrowDownRight size={14} aria-hidden="true" /></a>
          ))}
        </nav>
      </div>
      <div className="feature-directory-list">
        {featureGroups.map(({ id, title, intro, modules }) => (
          <section key={id} className="feature-directory-group" id={id} aria-labelledby={`${id}-title`}>
            <header className="feature-group-heading">
              <div><h3 id={`${id}-title`}>{title}</h3><p>{intro}</p></div>
              <div className="feature-group-art">
                <Image src={categoryArt[id]} alt="" fill sizes="(max-width: 540px) 28vw, (max-width: 920px) 30vw, 20vw" />
              </div>
            </header>
            {features.filter(feature => modules.includes(feature.preview)).map(feature => <FeatureRow key={feature.preview} feature={feature} />)}
          </section>
        ))}
      </div>
    </section>
  );
}
