import { useState } from "react";
import {
  AudioWaveform,
  Binary,
  Braces,
  Database,
  FunctionSquare,
  KeyRound,
  Layers,
  Network,
  Sparkles,
} from "lucide-react";

const BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

/** Devicon logos are genuine marks; some are authored dark, so we invert those. */
const INVERT = ["express", "github", "nextjs"];

function ConceptGlyph({ glyph }: { glyph?: string }) {
  const props = { size: 14, strokeWidth: 1.75, className: "text-warm/85" };
  switch (glyph) {
    case "sql":
    case "dbms":
      return <Database {...props} />;
    case "api":
      return <Network {...props} />;
    case "jwt":
      return <KeyRound {...props} />;
    case "audio":
      return <AudioWaveform {...props} />;
    case "shap":
      return <Sparkles {...props} />;
    case "dsa":
      return <Binary {...props} />;
    case "oop":
      return <Layers {...props} />;
    case "fp":
      return <FunctionSquare {...props} />;
    default:
      return <Braces {...props} />;
  }
}

export function TechIcon({
  icon,
  glyph,
}: {
  icon?: string;
  glyph?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!icon || failed) {
    return (
      <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[4px] border border-warm/25 bg-warm/10">
        <ConceptGlyph glyph={glyph} />
      </span>
    );
  }

  const invert = INVERT.some((key) => icon.includes(key));

  return (
    <img
      src={`${BASE}/${icon}.svg`}
      alt=""
      width={18}
      height={18}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-[18px] w-[18px] object-contain opacity-80 transition-opacity duration-300 group-hover/skill:opacity-100 ${
        invert ? "invert" : ""
      }`}
    />
  );
}
