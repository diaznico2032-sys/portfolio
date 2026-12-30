import { cn } from "@/lib/utils";

/*
 * Liquid glass, adapted from @suraj-xd's 21st.dev component (STYLE_GUIDE.md §2). A web approximation, not Apple's
 * material. Four layers, all `border-radius: inherit`, painted behind the host's content:
 *   1. refraction: backdrop blur + the #glass-distortion SVG filter (clipped so displaced pixels stay inside the shape)
 *   2-4. skin: tint, the inset white rim, and the outer shadow
 * Kept from the original: the filter, the rim, the tint-over-blur stack. Dropped: transition-all 700ms, the overshoot
 * curve, the padding/radius hover, the looping background. All styling lives in globals.css (.lg-*).
 */

/** Mount once, in the root layout. Zero-size rather than display:none, which some engines skip when resolving url(). */
export function GlassFilter() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute" }} focusable="false">
      <filter id="glass-distortion" x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox">
        <feTurbulence type="fractalNoise" baseFrequency="0.001 0.005" numOctaves="1" seed="17" result="turbulence" />
        <feComponentTransfer in="turbulence" result="mapped">
          <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
          <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
          <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
        </feComponentTransfer>
        <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
        <feSpecularLighting in="softMap" surfaceScale="5" specularConstant="1" specularExponent="100" lightingColor="white" result="specLight">
          <fePointLight x="-200" y="-200" z="300" />
        </feSpecularLighting>
        <feComposite in="specLight" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litImage" />
        <feDisplacementMap in="SourceGraphic" in2="softMap" scale="200" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

/**
 * The glass layers. Put inside an element with `lg` (position + isolation) and a border radius.
 * `tone="both"` pre-builds a light and a dark skin so the nav can crossfade between them by opacity alone.
 */
export function GlassLayers({ tone = "auto", className }: { tone?: "auto" | "both"; className?: string }) {
  return (
    <span aria-hidden className={cn("lg-layers", className)}>
      <span className="lg-clip">
        <span className="lg-refract" />
      </span>
      {tone === "both" ? (
        <>
          <span className="lg-skin lg-skin-light" />
          <span className="lg-skin lg-skin-dark" />
        </>
      ) : (
        <span className="lg-skin" />
      )}
    </span>
  );
}
