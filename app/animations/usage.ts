import type { AnimationSlug } from "./registry";

type UsageExample = {
  fileName: string;
  code: string;
};

function example(
  componentName: string,
  jsx = `<${componentName} />`,
  options: { imports?: string; setup?: string } = {},
): UsageExample {
  const indent = (source: string, spaces: number) =>
    source.split("\n").map((line) => `${" ".repeat(spaces)}${line}`).join("\n");

  return {
    fileName: `${componentName}.tsx`,
    code: `"use client";

${options.imports ? `${options.imports}\n` : ""}import ${componentName} from "./${componentName}";

export default function Example() {
${options.setup ? `${indent(options.setup, 2)}\n\n` : ""}  return (
${indent(jsx, 4)}
  );
}`,
  };
}

function textExample(componentName: string, text = "Make something move.", props = "") {
  return example(componentName, `<${componentName}${props ? ` ${props}` : ""}>${text}</${componentName}>`);
}


// Keep examples explicit so they match the props in the copyable component source.
export const ANIMATION_USAGE: Record<AnimationSlug, UsageExample> = {
  "blur-text": textExample("BlurText"),
  "per-letter-blur": textExample("PerLetterBlur"),
  "split-reveal": textExample("SplitReveal"),
  "kinetic-reveal": textExample("KineticReveal"),
  "narrative-text": textExample("NarrativeText", "Every great story starts with a little motion."),
  "wave-text": textExample("WaveText"),
  "elastic-text": textExample("ElasticText"),
  "gravity-drop": textExample("GravityDrop"),
  typewriter: example("Typewriter", '<Typewriter array={["Design", "Build", "Create"]} />'),
  counter: example("Counter", "<Counter value={250} />"),
  "ascii-morph": textExample("ASCIIMorph"),
  "data-stream-decode": textExample("DataStreamDecode"),
  "blueprint-wireframe": textExample("BlueprintWireframe"),
  "scanline-reveal": textExample("ScanlineReveal"),
  "on-hover-swap": textExample("OnHoverSwap", "Hover over me|Hello there"),
  "per-letter-hover": textExample("PerLetterHover"),
  "per-word-hover": textExample("PerWordHover"),
  "soft-glow-pulse": textExample("SoftGlowPulse"),
  "gradient-flow": example("GradientFlow", '<GradientFlow text="Follow the flow" speed={6} direction="right" />'),
  wednesday: textExample("Wednesday"),
  severance: textExample("Severance", "SEVERANCE"),
  "glitch-stabilize": textExample("GlitchStabilize"),
  "distored-text": textExample("DistortedText"),
  "word-morph": example("WordMorph", "<WordMorph />", {
    setup: "// Edit WORDS in WordMorph.tsx to change the sequence.",
  }),
  reveal: example("Reveal", '<Reveal text="Bring your next idea to life with motion." />'),
  "clip-path-reveal": textExample("ClipPathReveal"),
  "shimmer-text": textExample("ShimmerText"),
  "magnetic-letters": textExample("MagneticLetters"),
  "liquid-float": textExample("LiquidFloat"),
  "cyber-decode": textExample("CyberDecode", "Access granted", "speed={50}"),
  "elastic-bounce": textExample("ElasticBounce"),
  "hologram-flicker": textExample("HologramFlicker", "Hello, future", 'color="#00bfff"'),
  "particle-assemble": textExample("ParticleAssemble"),
  "breathing-type": textExample("BreathingType", "Take a breath", "typeSpeed={100}"),
  "liquid-cursor": textExample("LiquidCursor", "Go with the flow", "viscosity={0.15}"),
  "3d-rotate": textExample("ThreeDRotate", "A new perspective", "perspective={1000}"),
  "character-orbit": textExample("CharacterOrbit"),
  "chromatic-separation": textExample("ChromaticSeparation"),
  "ink-bleed": textExample("InkBleed"),
  "rolling-baseline": textExample("RollingBaseline"),
  "text-tunnel": textExample("TextTunnel"),
  "typography-shutter": textExample("TypographyShutter"),
  "vertical-cascade": textExample("VerticalCascade"),
  "prismatic-shift": textExample("PrismaticShift"),
  "text-slide": textExample("TextSlide"),
  "text-glitch": textExample("TextGlitch"),

  "code-grid": example("CodeGrid"),
  "border-shard": example("BorderShard"),
  "gradient-border": example("GradientBorder"),
  "gradient-card": example("GradientCard"),
  "scramble-screen": example("ScrambleScreen"),
  "ludwig-hover": example("LudwigHover"),
  "glow-stars": example("GlowStars"),
  "purple-trails": example("PurpleTrails"),
  "spotlight-card": example("SpotlightCard"),
  "flip-card": example("FlipCard"),
  "marquee-strip": example("MarqueeStrip"),
  "ripple-surface": example("RippleSurface"),
  "floating-label": example("FloatingLabel"),
  "expandable-card": example("ExpandableCard", `<ExpandableCard title="Project details">
  <p>Click the card to reveal more about your project.</p>
</ExpandableCard>`),
  "fullscreen-menu": example("FullscreenMenu"),
  "horizontal-gallery": example("HorizontalGallery", `<div
  ref={scrollContainer}
  style={{ height: 500, overflowY: "auto", containerType: "size" }}
>
  <HorizontalGallery
    items={["Design", "Build", "Launch", "Repeat"]}
    scrollContainer={scrollContainer}
  />
</div>`, {
    imports: 'import { useRef } from "react";',
    setup: "const scrollContainer = useRef<HTMLDivElement>(null);",
  }),
  "physics-modal": example("PhysicsModal"),
  "sliding-indicator": example("SlidingIndicator", '<SlidingIndicator items={["Overview", "Features", "Pricing"]} />'),
  "video-hover-preview": example("VideoHoverPreview", `<VideoHoverPreview
  src="https://mdn.github.io/shared-assets/videos/flower.mp4"
  poster="https://mdn.github.io/shared-assets/images/examples/flowers.jpg"
/>`),
  "ambient-bloom": example("AmbientBloom"),
  "hover-image-switch-card": example("HoverImageSwitchCard"),

  "border-reveal-button": example("BorderRevealButton"),
  "pixel-dissolve-button": example("PixelDissolveButton"),
  "liquid-fill-button": example("LiquidFillButton"),
  "magnetic-field-button": example("MagneticFieldButton"),
  "split-expand-button": example("SplitExpandButton"),
  "particle-burst-button": example("ParticleBurstButton"),
  "ghost-fill-button": example("GhostFillButton"),
  "slide-arrow-button": example("SlideArrowButton"),
  "success-morph-button": example("SuccessMorphButton"),
  "morph-shade-button": example("MorphShadeButton"),
};
