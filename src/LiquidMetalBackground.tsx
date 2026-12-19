import React, { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { ShaderFill, type Shader } from '@figma/expressive-components';
import { setup, render, manifest } from './shaders/liquidMetal';

// Figma's Liquid Metal fill and the parameters on the organisation frame.
const liquidMetal: Shader = {
  setup,
  render,
  manifest,
  params: {
    color1: { r: 0.3607843220233917, g: 0.6745098233222961, b: 0.9921568632125854, a: 1 },
    color2: { r: 0.8705882430076599, g: 0.8705882430076599, b: 0.8705882430076599, a: 1 },
    color3: { r: 0.3921568691730499, g: 0.3921568691730499, b: 0.3921568691730499, a: 1 },
    color4: { r: 0.8078431487083435, g: 0.8078431487083435, b: 0.8078431487083435, a: 1 },
    seed: 348, speed: 1.6, featureScale: 0.53, amplitude: 0,
    frequency: 0.92, definition: 6, bands: 1.7, grain: 0.04,
    exposure: 1, contrastAmt: 1.2, saturation: 1
  }
};

// ShaderFill observes its canvas with 'device-pixel-content-box'. Safari has no
// such box and throws, which would unmount the whole app. Retry with the default box.
function patchResizeObserver() {
  if (typeof ResizeObserver === 'undefined' || typeof ResizeObserverEntry === 'undefined' ||
      'devicePixelContentBoxSize' in ResizeObserverEntry.prototype) return;
  const observe = ResizeObserver.prototype.observe;
  ResizeObserver.prototype.observe = function (target, options) {
    return options?.box === 'device-pixel-content-box'
      ? observe.call(this, target)
      : observe.call(this, target, options);
  };
}
patchResizeObserver();

// The shader is decoration: if it fails, keep the static background behind it.
class ShaderBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export function LiquidMetalBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 710, height: 758 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const resize = () => {
      const { width, height } = element.getBoundingClientRect();
      if (width && height) setSize(old => {
        const next = { width: Math.round(width), height: Math.round(height) };
        return old.width === next.width && old.height === next.height ? old : next;
      });
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="liquid-metal-background" ref={ref} aria-hidden="true">
      <ShaderBoundary>
        <ShaderFill shader={liquidMetal} width={size.width} height={size.height}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
      </ShaderBoundary>
    </div>
  );
}
