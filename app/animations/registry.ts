import { Type, Square, MousePointerClick } from "lucide-react";
import type { ComponentType } from "react";

import BlurText from "./text/BlurText/BlurText";
import PerLetterBlur from "./text/PerLetterBlur/PerLetterBlur";
import WaveText from "./text/WaveText/WaveText";
import ElasticText from "./text/ElasticText/ElasticText";
import GravityDrop from "./text/GravityDrop/GravityDrop";
import SplitReveal from "./text/SplitReveal/SplitReveal";
import Typewriter from "./text/Typewriter/Typewriter";
import OnHoverSwap from "./text/OnHoverSwap/OnHoverSwap";
import KineticReveal from "./text/KineticReveal/KineticReveal";
import NarrativeText from "./text/NarrativeText/NarrativeText";
import ASCIIMorph from "./text/ASCIIMorph/ASCIIMorph";
import GlitchStabilize from "./text/GlitchStabilize/GlitchStabilize";
import GradientFlow from "./text/GradientFlow/GradientFlow";
import PaveText from "./text/PaveText/PaveText";
import SoftGlowPulse from "./text/SoftGlowPulse/SoftGlowPulse";
import Wednesday from "./text/Wednesday/Wednesday";
import Counter from "./text/Counter/Counter";
import PerLetterHover from "./text/PerLetterHover/PerLetterHover";
import PerWordHover from "./text/PerWordHover/PerWordHover";
import Severance from "./text/Severance/Severance";
import BlueprintWireframe from "./text/BlueprintWireframe/BlueprintWireframe";
import DataStreamDecode from "./text/DataStreamDecode/DataStreamDecode";
import ScanlineReveal from "./text/ScanlineReveal/ScanlineReveal";
import DistortedText from "./text/DistortedText/DistortedText";
import WordMorph from "./text/WordMorph/WordMorph";
import Reveal from "./text/Reveal/Reveal";
import ClipPathReveal from "./text/ClipPathReveal/ClipPathReveal";
import ShimmerText from "./text/ShimmerText/ShimmerText";
import MagneticLetters from "./text/MagneticLetters/MagneticLetters";
import LiquidFloat from "./text/LiquidFloat/LiquidFloat";
import CyberDecode from "./text/CyberDecode/CyberDecode";
import ElasticBounce from "./text/ElasticBounce/ElasticBounce";
import HologramFlicker from "./text/HologramFlicker/HologramFlicker";
import ParticleAssemble from "./text/ParticleAssemble/ParticleAssemble";
import BreathingType from "./text/BreathingType/BreathingType";
import LiquidCursor from "./text/LiquidCursor/LiquidCursor";
import ThreeDRotate from "./text/3DRotate/3DRotate";
import CharacterOrbit from "./text/CharacterOrbit/CharacterOrbit";
import ChromaticSeparation from "./text/ChromaticSeparation/ChromaticSeparation";
import InkBleed from "./text/InkBleed/InkBleed";
import RollingBaseline from "./text/RollingBaseline/RollingBaseline";
import TextTunnel from "./text/TextTunnel/TextTunnel";
import TypographyShutter from "./text/TypographyShutter/TypographyShutter";
import VerticalCascade from "./text/VerticalCascade/VerticalCascade";
import PrismaticShift from "./text/PrismaticShift/PrismaticShift";
import TextSlide from "./text/TextSlide/TextSlide";
import TextGlitch from "./text/TextGlitch/TextGlitch";
import WordReel from "./text/WordReel/WordReel";

import blurTextCode from "./text/BlurText/BlurText.code";
import perLetterBlurCode from "./text/PerLetterBlur/PerLetterBlur.code";
import waveTextCode from "./text/WaveText/WaveText.code";
import elasticTextCode from "./text/ElasticText/ElasticText.code";
import gravityDrop from "./text/GravityDrop/GravityDrop.code";
import splitRevealCode from "./text/SplitReveal/SplitReveal.code";
import typewriterCode from "./text/Typewriter/Typewriter.code";
import onHoverSwapCode from "./text/OnHoverSwap/OnHoverSwap.code";
import kineticRevealCode from "./text/KineticReveal/KineticReveal.code";
import narrativeText from "./text/NarrativeText/NarrativeText.code";
import asmiiMorphCode from "./text/ASCIIMorph/ASCIIMorph.code";
import glitchStabilize from "./text/GlitchStabilize/GlitchStabilize.code";
import gradientFlow from "./text/GradientFlow/GradientFlow.code";
import paveTextCode, { css as paveTextCss } from "./text/PaveText/PaveText.code";
import softGlowPulse from "./text/SoftGlowPulse/SoftGlowPulse.code";
import wednesday from "./text/Wednesday/Wednesday.code";
import counter from "./text/Counter/Counter.code";
import perLetterHover from "./text/PerLetterHover/PerLetterHover.code";
import perWordHover from "./text/PerWordHover/PerWordHover.code";
import dataStreamDecodeCode from "./text/DataStreamDecode/DataStreamDecode.code";
import blueprintWireframeCode from "./text/BlueprintWireframe/BlueprintWireframe.code";
import scanlineRevealCode from "./text/ScanlineReveal/ScanlineReveal.code";
import distortedTextCode from "./text/DistortedText/DistortedText.code";
import wordMorphCode from "./text/WordMorph/WordMorph.code";
import revealCode from "./text/Reveal/Reveal.code";
import severanceCode from "./text/Severance/Severance.code";
import clipPathRevealCode from "./text/ClipPathReveal/ClipPathReveal.code";
import shimmerTextCode from "./text/ShimmerText/ShimmerText.code";
import magneticLettersCode from "./text/MagneticLetters/MagneticLetters.code";
import liquidFloatCode from "./text/LiquidFloat/LiquidFloat.code";
import cyberDecodeCode from "./text/CyberDecode/CyberDecode.code";
import elasticBounceCode from "./text/ElasticBounce/ElasticBounce.code";
import hologramFlickerCode from "./text/HologramFlicker/HologramFlicker.code";
import particleAssembleCode from "./text/ParticleAssemble/ParticleAssemble.code";
import breathingTypeCode from "./text/BreathingType/BreathingType.code";
import liquidCursorCode from "./text/LiquidCursor/LiquidCursor.code";
import threeDRotateCode from "./text/3DRotate/3DRotate.code";
import characterOrbitCode from "./text/CharacterOrbit/CharacterOrbit.code";
import chromaticSeparationCode from "./text/ChromaticSeparation/ChromaticSeparation.code";
import inkBleedCode from "./text/InkBleed/InkBleed.code";
import rollingBaselineCode from "./text/RollingBaseline/RollingBaseline.code";
import textTunnelCode from "./text/TextTunnel/TextTunnel.code";
import typographyShutterCode from "./text/TypographyShutter/TypographyShutter.code";
import verticalCascadeCode from "./text/VerticalCascade/VerticalCascade.code";
import prismaticShiftCode from "./text/PrismaticShift/PrismaticShift.code.js";
import textSlideCode from "./text/TextSlide/TextSlide.code.js";
import textGlitchCode from "./text/TextGlitch/TextGlitch.code.js";
import wordReelCode from "./text/WordReel/WordReel.code.js";

import CodeGrid from "./components/CodeGrid/CodeGrid";
import BorderShard from "./components/BorderShard/BorderShard";
import GradientBorder from "./components/GradientBorder/GradientBorder";
import GradientCard from "./components/GradientCard/GradientCard";
import ScrambleScreen from "./components/ScrambleScreen/ScrambleScreen";
import LudwigHover from "./components/LudwigHover/LudwigHover";
import GlowStars from "./components/GlowStars/GlowStars";
import PurpleTrails from "./components/PurpleTrail/PurpleTrail";
import SpotlightCard from "./components/SpotlightCard/SpotlightCard";
import FlipCard from "./components/FlipCard/FlipCard";
import MarqueeStrip from "./components/MarqueeStrip/MarqueeStrip";
import RippleSurface from "./components/RippleSurface/RippleSurface";
import FloatingLabel from "./components/FloatingLabel/FloatingLabel";
import ExpandableCard from "./components/ExpandableCard/ExpandableCard";
import FullscreenMenu from "./components/FullscreenMenu/FullscreenMenu";
import HorizontalGallery from "./components/HorizontalGallery/HorizontalGallery";
import PhysicsModal from "./components/PhysicsModal/PhysicsModal";
import SlidingIndicator from "./components/SlidingIndicator/SlidingIndicator";
import VideoHoverPreview from "./components/VideoHoverPreview/VideoHoverPreview";
import AmbientBloom from "./components/AmbientBloom/AmbientBloom";
import HoverImageSwitchCard from "./components/HoverImageSwitchCard/HoverImageSwitchCard";

import codegrid, {
  css as codegridCss,
} from "./components/CodeGrid/CodeGrid.code";
import borderShard, {
  css as borderShardCss,
} from "./components/BorderShard/BorderShard.code";
import gradientBorder, {
  css as gradientBorderCss,
} from "./components/GradientBorder/GradientBorder.code";
import gradientCard, {
  css as gradientCardCss,
} from "./components/GradientCard/GradientCard.code";
import scrambleScreen, {
  css as scrambleScreenCss,
} from "./components/ScrambleScreen/ScrambleScreen.code";
import ludwigHover, {
  css as ludwigHoverCss,
} from "./components/LudwigHover/LudwigHover.code";
import glowStarsCode from "./components/GlowStars/GlowStars.code";
import purpleTrailCode from "./components/PurpleTrail/PurpleTrail.code";
import spotlightCardCode from "./components/SpotlightCard/SpotlightCard.code";
import flipCardCode from "./components/FlipCard/FlipCard.code";
import marqueeStripCode from "./components/MarqueeStrip/MarqueeStrip.code";
import rippleSurfaceCode from "./components/RippleSurface/RippleSurface.code";
import floatingLabelCode from "./components/FloatingLabel/FloatingLabel.code";
import expandableCardCode, { css as expandableCardCss } from "./components/ExpandableCard/ExpandableCard.code";
import fullscreenMenuCode, { css as fullscreenMenuCss } from "./components/FullscreenMenu/FullscreenMenu.code";
import horizontalGalleryCode, { css as horizontalGalleryCss } from "./components/HorizontalGallery/HorizontalGallery.code";
import physicsModalCode, { css as physicsModalCss } from "./components/PhysicsModal/PhysicsModal.code";
import slidingIndicatorCode, { css as slidingIndicatorCss } from "./components/SlidingIndicator/SlidingIndicator.code";
import videoHoverPreviewCode from "./components/VideoHoverPreview/VideoHoverPreview.code";
import ambientBloomCode from "./components/AmbientBloom/AmbientBloom.code";
import hoverImageSwitchCardCode, { css as hoverImageSwitchCardCss } from "./components/HoverImageSwitchCard/HoverImageSwitchCard.code";

import BorderRevealButton from "./buttons/BorderRevealButton/BorderRevealButton";
import PixelDissolveButton from "./buttons/PixelDissolveButton/PixelDissolveButton";
import LiquidFillButton from "./buttons/LiquidFillButton/LiquidFillButton";
import MagneticFieldButton from "./buttons/MagneticFieldButton/MagneticFieldButton";
import SplitExpandButton from "./buttons/SplitExpandButton/SplitExpandButton";
import ParticleBurstButton from "./buttons/ParticleBurstButton/ParticleBurstButton";
import GhostFillButton from "./buttons/GhostFillButton/GhostFillButton";
import SlideArrowButton from "./buttons/SlideArrowButton/SlideArrowButton";
import SuccessMorphButton from "./buttons/SuccessMorphButton/SuccessMorphButton";
import MorphShadeButton from "./buttons/MorphShadeButton/MorphShadeButton";
import SwingButton from "./buttons/SwingButton/SwingButton";
import EchoButton from "./buttons/EchoButton/EchoButton";
import borderRevealButtonCode from "./buttons/BorderRevealButton/BorderRevealButton.code";
import pixelDissolveButtonCode from "./buttons/PixelDissolveButton/PixelDissolveButton.code";
import liquidFillButtonCode from "./buttons/LiquidFillButton/LiquidFillButton.code";
import magneticFieldButtonCode from "./buttons/MagneticFieldButton/MagneticFieldButton.code";
import splitExpandButtonCode from "./buttons/SplitExpandButton/SplitExpandButton.code";
import particleBurstButtonCode from "./buttons/ParticleBurstButton/ParticleBurstButton.code";
import ghostFillButtonCode from "./buttons/GhostFillButton/GhostFillButton.code";
import slideArrowButtonCode from "./buttons/SlideArrowButton/SlideArrowButton.code";
import successMorphButtonCode from "./buttons/SuccessMorphButton/SuccessMorphButton.code";
import morphShadeButtonCode from "./buttons/MorphShadeButton/MorphShadeButton.code.js";
import swingButtonCode from "./buttons/SwingButton/SwingButton.code.js";
import echoButtonCode from "./buttons/EchoButton/EchoButton.code.js";

export type AnimationEntry = {
  name: string;
  component: ComponentType<unknown>;
  code: string;
  css?: string;
};

export const ANIMATIONS = {
  "text-animations": {
    title: "Text Animations",
    icon: Type,
    items: {
      "blur-text": {
        name: "Blur Text",
        component: BlurText,
        code: blurTextCode,
      },
      "per-letter-blur": {
        name: "Per Letter Blur",
        component: PerLetterBlur,
        code: perLetterBlurCode,
      },
      "split-reveal": {
        name: "Split Reveal",
        component: SplitReveal,
        code: splitRevealCode,
      },
      "kinetic-reveal": {
        name: "Kinetic Reveal",
        component: KineticReveal,
        code: kineticRevealCode,
      },
      "narrative-text": {
        name: "Narrative Text",
        component: NarrativeText,
        code: narrativeText,
      },
      "wave-text": {
        name: "Wave Text",
        component: WaveText,
        code: waveTextCode,
      },
      "elastic-text": {
        name: "Elastic Text",
        component: ElasticText,
        code: elasticTextCode,
      },
      "gravity-drop": {
        name: "Gravity Drop",
        component: GravityDrop,
        code: gravityDrop,
      },
      typewriter: {
        name: "Typewriter",
        component: Typewriter,
        code: typewriterCode,
      },
      counter: {
        name: "Counter",
        component: Counter,
        code: counter,
      },
      "ascii-morph": {
        name: "ASCII Morph",
        component: ASCIIMorph,
        code: asmiiMorphCode,
      },
      "data-stream-decode": {
        name: "Data Stream Decode",
        component: DataStreamDecode,
        code: dataStreamDecodeCode,
      },
      "blueprint-wireframe": {
        name: "Blueprint Wireframe Text",
        component: BlueprintWireframe,
        code: blueprintWireframeCode,
      },
      "scanline-reveal": {
        name: "Scanline Reveal",
        component: ScanlineReveal,
        code: scanlineRevealCode,
      },
      "on-hover-swap": {
        name: "On Hover Swap",
        component: OnHoverSwap,
        code: onHoverSwapCode,
      },
      "per-letter-hover": {
        name: "Per Letter Hover",
        component: PerLetterHover,
        code: perLetterHover,
      },
      "per-word-hover": {
        name: "Per Word Hover",
        component: PerWordHover,
        code: perWordHover,
      },
      "soft-glow-pulse": {
        name: "Soft Glow Pulse",
        component: SoftGlowPulse,
        code: softGlowPulse,
      },
      "gradient-flow": {
        name: "Gradient Flow",
        component: GradientFlow,
        code: gradientFlow,
      },
      "pave-text": {
        name: "Pavé Text",
        component: PaveText,
        code: paveTextCode,
        css: paveTextCss,
      },
      wednesday: {
        name: "Wednesday",
        component: Wednesday,
        code: wednesday,
      },
      severance: {
        name: "Severance",
        component: Severance,
        code: severanceCode,
      },
      "glitch-stabilize": {
        name: "Glitch Stabilize",
        component: GlitchStabilize,
        code: glitchStabilize,
      },
      "distored-text": {
        name: "Distorted Text",
        component: DistortedText,
        code: distortedTextCode,
      },
      "word-morph": {
        name: "Word Morph",
        component: WordMorph,
        code: wordMorphCode,
      },
      reveal: {
        name: "Reveal",
        component: Reveal,
        code: revealCode,
      },
      "clip-path-reveal": {
        name: "Clip Path Reveal",
        component: ClipPathReveal,
        code: clipPathRevealCode,
      },
      "shimmer-text": {
        name: "Shimmer Text",
        component: ShimmerText,
        code: shimmerTextCode,
      },
      "magnetic-letters": {
        name: "Magnetic Letters",
        component: MagneticLetters,
        code: magneticLettersCode,
      },
      "liquid-float": {
        name: "Liquid Float",
        component: LiquidFloat,
        code: liquidFloatCode,
      },
      "cyber-decode": {
        name: "Cyber Decode",
        component: CyberDecode,
        code: cyberDecodeCode,
      },
      "elastic-bounce": {
        name: "Elastic Bounce",
        component: ElasticBounce,
        code: elasticBounceCode,
      },
      "hologram-flicker": {
        name: "Hologram Flicker",
        component: HologramFlicker,
        code: hologramFlickerCode,
      },
      "particle-assemble": {
        name: "Particle Assemble",
        component: ParticleAssemble,
        code: particleAssembleCode,
      },
      "breathing-type": {
        name: "Breathing Type",
        component: BreathingType,
        code: breathingTypeCode,
      },
      "liquid-cursor": {
        name: "Liquid Cursor",
        component: LiquidCursor,
        code: liquidCursorCode,
      },
      "3d-rotate": {
        name: "3D Rotate",
        component: ThreeDRotate,
        code: threeDRotateCode,
      },
      "character-orbit": {
        name: "Character Orbit",
        component: CharacterOrbit,
        code: characterOrbitCode,
      },
      "chromatic-separation": {
        name: "Chromatic Separation",
        component: ChromaticSeparation,
        code: chromaticSeparationCode,
      },
      "ink-bleed": {
        name: "Ink Bleed",
        component: InkBleed,
        code: inkBleedCode,
      },
      "rolling-baseline": {
        name: "Rolling Baseline",
        component: RollingBaseline,
        code: rollingBaselineCode,
      },
      "text-tunnel": {
        name: "Text Tunnel",
        component: TextTunnel,
        code: textTunnelCode,
      },
      "typography-shutter": {
        name: "Typography Shutter",
        component: TypographyShutter,
        code: typographyShutterCode,
      },
      "vertical-cascade": {
        name: "Vertical Cascade",
        component: VerticalCascade,
        code: verticalCascadeCode,
      },
      "prismatic-shift": {
        name: "Prismatic Shift",
        component: PrismaticShift,
        code: prismaticShiftCode,
      },
      "text-slide": {
        name: "Text Slide",
        component: TextSlide,
        code: textSlideCode,
      },
      "text-glitch": {
        name: "Text Glitch",
        component: TextGlitch,
        code: textGlitchCode,
      },
      "word-reel": {
        name: "Word Reel",
        component: WordReel,
        code: wordReelCode,
      },
    },
  },
  components: {
    title: "Components",
    icon: Square,
    items: {
      "code-grid": {
        name: "Code Grid",
        component: CodeGrid,
        code: codegrid,
        css: codegridCss,
      },
      "border-shard": {
        name: "Border Shard",
        component: BorderShard,
        code: borderShard,
        css: borderShardCss,
      },
      "gradient-border": {
        name: "Gradient Border",
        component: GradientBorder,
        code: gradientBorder,
        css: gradientBorderCss,
      },
      "gradient-card": {
        name: "Gradient Card",
        component: GradientCard,
        code: gradientCard,
        css: gradientCardCss,
      },
      "scramble-screen": {
        name: "Scramble Screen",
        component: ScrambleScreen,
        code: scrambleScreen,
        css: scrambleScreenCss,
      },
      "ludwig-hover": {
        name: "Ludwig Hover",
        component: LudwigHover,
        code: ludwigHover,
        css: ludwigHoverCss,
      },
      "glow-stars": {
        name: "Glow Stars",
        component: GlowStars,
        code: glowStarsCode,
      },
      "purple-trails": {
        name: "Purple Trails",
        component: PurpleTrails,
        code: purpleTrailCode,
      },
      "spotlight-card": {
        name: "Spotlight Card",
        component: SpotlightCard,
        code: spotlightCardCode,
      },
      "flip-card": {
        name: "Flip Card",
        component: FlipCard,
        code: flipCardCode,
      },
      "marquee-strip": {
        name: "Marquee Strip",
        component: MarqueeStrip,
        code: marqueeStripCode,
      },
      "ripple-surface": {
        name: "Ripple Surface",
        component: RippleSurface,
        code: rippleSurfaceCode,
      },
      "floating-label": {
        name: "Floating Label",
        component: FloatingLabel,
        code: floatingLabelCode,
      },
      "expandable-card": {
        name: "Expandable Card",
        component: ExpandableCard,
        code: expandableCardCode,
        css: expandableCardCss,
      },
      "fullscreen-menu": {
        name: "Fullscreen Menu",
        component: FullscreenMenu,
        code: fullscreenMenuCode,
        css: fullscreenMenuCss,
      },
      "horizontal-gallery": {
        name: "Horizontal Gallery",
        component: HorizontalGallery,
        code: horizontalGalleryCode,
        css: horizontalGalleryCss,
      },
      "physics-modal": {
        name: "Physics Modal",
        component: PhysicsModal,
        code: physicsModalCode,
        css: physicsModalCss,
      },
      "sliding-indicator": {
        name: "Sliding Indicator",
        component: SlidingIndicator,
        code: slidingIndicatorCode,
        css: slidingIndicatorCss,
      },
      "video-hover-preview": {
        name: "Video Hover Preview",
        component: VideoHoverPreview,
        code: videoHoverPreviewCode,
      },
      "ambient-bloom": {
        name: "Ambient Bloom",
        component: AmbientBloom,
        code: ambientBloomCode,
      },
      "hover-image-switch-card": {
        name: "Hover Image Switch Card",
        component: HoverImageSwitchCard,
        code: hoverImageSwitchCardCode,
        css: hoverImageSwitchCardCss,
      },
    },
  },
  buttons: {
    title: "Buttons",
    icon: MousePointerClick,
    items: {
      "border-reveal-button": {
        name: "Border Reveal Button",
        component: BorderRevealButton,
        code: borderRevealButtonCode,
      },
      "pixel-dissolve-button": {
        name: "Pixel Dissolve Button",
        component: PixelDissolveButton,
        code: pixelDissolveButtonCode,
      },
      "liquid-fill-button": {
        name: "Liquid Fill Button",
        component: LiquidFillButton,
        code: liquidFillButtonCode,
      },
      "magnetic-field-button": {
        name: "Magnetic Field Button",
        component: MagneticFieldButton,
        code: magneticFieldButtonCode,
      },
      "split-expand-button": {
        name: "Split Expand Button",
        component: SplitExpandButton,
        code: splitExpandButtonCode,
      },
      "particle-burst-button": {
        name: "Particle Burst Button",
        component: ParticleBurstButton,
        code: particleBurstButtonCode,
      },
      "ghost-fill-button": {
        name: "Ghost Fill Button",
        component: GhostFillButton,
        code: ghostFillButtonCode,
      },
      "slide-arrow-button": {
        name: "Slide Arrow Button",
        component: SlideArrowButton,
        code: slideArrowButtonCode,
      },
      "success-morph-button": {
        name: "Success Morph Button",
        component: SuccessMorphButton,
        code: successMorphButtonCode,
      },
      "morph-shade-button": {
        name: "Morph Shade Button",
        component: MorphShadeButton,
        code: morphShadeButtonCode,
      },
      "swing-button": {
        name: "Swing Button",
        component: SwingButton,
        code: swingButtonCode,
      },
      "echo-button": {
        name: "Echo Button",
        component: EchoButton,
        code: echoButtonCode,
      },
    },
  },
};

export type AnimationSlug = {
  [Category in keyof typeof ANIMATIONS]: keyof (typeof ANIMATIONS)[Category]["items"];
}[keyof typeof ANIMATIONS];

export const ANIMATIONS_BY_ID = Object.fromEntries(
  Object.values(ANIMATIONS).flatMap((category) =>
    Object.entries(category.items),
  ),
) as Record<AnimationSlug, AnimationEntry>;
