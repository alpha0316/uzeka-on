import React from 'react';

/* The board is the Figma export rather than a second copy of the dashboard.
   Its width is set in CSS against the panel, so there is nothing to measure. */
function WorkspaceHero({ eyebrow, title, description, image }) {
  const strands = Array.from({ length: 22 }, (_, i) => {
    const t = i / 21;
    return `M -110 ${470 + t * 250} C 80 ${320 + t * 250}, 230 ${75 + t * 250}, 660 ${-20 + t * 250} S 870 ${-65 + t * 250}, 980 ${-90 + t * 250}`;
  });
  return <aside className="panel workspace-hero">
    <svg className="workspace-hero-waves" viewBox="0 0 800 700" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="workspace-wave-color" x1="0" x2="1" y1="1" y2="0">
        <stop stopColor="#7fed82" stopOpacity=".95" /><stop offset=".5" stopColor="#c3f059" stopOpacity="1" /><stop offset="1" stopColor="#36f3be" stopOpacity="1" />
      </linearGradient></defs>
      <g className="workspace-wave-drift" fill="none" stroke="url(#workspace-wave-color)" strokeWidth="1.25" vectorEffect="non-scaling-stroke">
        {strands.map((d, i) => <path key={i} d={d} vectorEffect="non-scaling-stroke" />)}
      </g>
    </svg>
    <div className="workspace-hero-copy"><div>{eyebrow}</div><h2>{title}</h2><p>{description}</p></div>
    <div className="workspace-hero-art" aria-hidden="true">
      <img className="workspace-hero-board" src={image} alt="" />
    </div>
  </aside>;
}
export default WorkspaceHero;
