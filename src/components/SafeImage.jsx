import { memo, useState } from "react";
import { FALLBACK_EVENT_IMAGE } from "../utils/eventUtils";

function SafeImage({
  src,
  alt = "",
  className = "",
  loading = "lazy",
  fallback = FALLBACK_EVENT_IMAGE,
  ...props
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallback);
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <div
          className={`absolute inset-0 bg-slate-800 animate-pulse ${props.fill ? "" : ""}`}
          aria-hidden
        />
      )}
      <img
        {...props}
        src={currentSrc || fallback}
        alt={alt}
        loading={loading}
        decoding="async"
        className={`${className} ${loaded ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (currentSrc !== fallback) {
            setCurrentSrc(fallback);
            setLoaded(false);
          }
        }}
      />
    </>
  );
}

export default memo(SafeImage);
