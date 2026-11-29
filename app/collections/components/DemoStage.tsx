import { useEffect, useRef, useState } from "react";
import { ANIMATIONS_BY_ID, type AnimationSlug } from "../../animations/registry";
import HorizontalGallery from "../../animations/components/HorizontalGallery/HorizontalGallery";
import VideoHoverPreview from "../../animations/components/VideoHoverPreview/VideoHoverPreview";
import styles from "../collections.module.css";

const sampleVideo = "https://mdn.github.io/shared-assets/videos/flower.mp4";

export default function DemoStage({ slug, replayKey }: { slug: AnimationSlug; replayKey: number }) {
  const stage = useRef<HTMLDivElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const Demo = ANIMATIONS_BY_ID[slug].component;

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const startWhenRevealed = () => {
      const state = element.dataset.revealState;
      if (state && state !== "settled") return;
      observer.disconnect();
      setReady(true);
    };
    const observer = new MutationObserver(startWhenRevealed);
    observer.observe(element, { attributes: true, attributeFilter: ["data-reveal-state"] });
    startWhenRevealed();
    return () => observer.disconnect();
  }, []);

  function renderDemo() {
    switch (slug) {
      case "horizontal-gallery": return <HorizontalGallery scrollContainer={gallery} />;
      case "video-hover-preview": return <VideoHoverPreview src={sampleVideo} poster="https://mdn.github.io/shared-assets/images/examples/flowers.jpg" />;
      default: return <Demo />;
    }
  }

  return (
    <div ref={stage} className={styles.stage} data-reveal="fade up" data-reveal-detail data-intro>
      {slug === "horizontal-gallery" ? (
        <div key={replayKey} ref={gallery} className={styles.galleryScroll} tabIndex={0} role="region" aria-label="Scroll to move the gallery">
          {ready && renderDemo()}
        </div>
      ) : (
        <div key={replayKey} className={styles.demoFrame}>
          {ready && renderDemo()}
        </div>
      )}
    </div>
  );
}
