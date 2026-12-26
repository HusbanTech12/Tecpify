import Image from "next/image";

const LOGO_SRC = "/brand/tecpify-logo.png";
const LOGO_SIZES = "(max-width: 768px) 86vw, 520px";

export function SplashScreen() {
  return (
    <div
      className="loader"
      id="loader"
      role="dialog"
      aria-modal="true"
      aria-label="Tecpify"
    >
      <div className="splash-aura splash-aura-wide" aria-hidden="true" />
      <div className="splash-aura splash-aura-core" aria-hidden="true" />
      <div className="splash-stage">
        <div className="splash-mark">
          <Image
            className="splash-full loader-logo"
            id="loaderLogo"
            src={LOGO_SRC}
            alt="Tecpify — Innovate, Automate, Grow"
            fill
            sizes={LOGO_SIZES}
            preload
            fetchPriority="high"
          />
          <Image
            className="splash-layer splash-emblem"
            src={LOGO_SRC}
            alt=""
            fill
            sizes={LOGO_SIZES}
            loading="eager"
            aria-hidden="true"
          />
          <Image
            className="splash-layer splash-word"
            src={LOGO_SRC}
            alt=""
            fill
            sizes={LOGO_SIZES}
            loading="eager"
            aria-hidden="true"
          />
          <Image
            className="splash-layer splash-tag"
            src={LOGO_SRC}
            alt=""
            fill
            sizes={LOGO_SIZES}
            loading="eager"
            aria-hidden="true"
          />
          <span className="splash-sheen" aria-hidden="true" />
        </div>
        <div
          className="splash-progress"
          role="progressbar"
          aria-label="Loading"
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span className="splash-progress-track" aria-hidden="true">
            <i className="splash-progress-fill" />
          </span>
        </div>
      </div>
    </div>
  );
}
