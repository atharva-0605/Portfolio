import { PROJECTS, type ProjectSlug } from "@/data/projects";
import { PROJECT_ACCENTS } from "@/components/three/studio-textures";

interface DeveloperStudioFallbackProps {
  activeProjectSlug: ProjectSlug;
}

/**
 * Matching architectural isometric SVG representation of AP Developer Studio.
 * Displayed cleanly during lazy 3D load, when WebGL is disabled,
 * or under prefers-reduced-motion.
 */
export function DeveloperStudioFallback({
  activeProjectSlug,
}: DeveloperStudioFallbackProps) {
  const project =
    PROJECTS.find((item) => item.slug === activeProjectSlug) ?? PROJECTS[0];
  const accent = PROJECT_ACCENTS[project.slug] ?? "#4F46E5";
  const metricText =
    project.metrics[0] != null
      ? `${project.metrics[0].value} ${project.metrics[0].label}`
      : project.domain;

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[78%] w-[78%] rounded-full bg-gradient-brand-soft opacity-80 blur-3xl"
      />
      <svg
        viewBox="0 0 460 360"
        className="relative h-full w-full max-w-[480px] select-none"
        role="img"
        aria-label={`AP Developer Studio isometric fallback displaying ${project.title}: ${project.subtitle}`}
      >
        <defs>
          <radialGradient id="studio-floor-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="desk-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
          <linearGradient id="monitor-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EEF2FF" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse
          cx="230"
          cy="308"
          rx="168"
          ry="24"
          fill="url(#studio-floor-shadow)"
        />

        {/* Desk legs */}
        <path
          d="M110 218 L104 294 M350 218 L356 294 M160 250 L158 308 M300 250 L302 308"
          stroke="#CBD5E1"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Isometric desk tabletop */}
        <polygon
          points="230,174 398,224 230,274 62,224"
          fill="url(#desk-top)"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <polygon
          points="62,224 230,274 230,286 62,236"
          fill="#E2E8F0"
        />
        <polygon
          points="230,274 398,224 398,236 230,286"
          fill="#CBD5E1"
        />

        {/* Desk mat */}
        <polygon
          points="230,202 316,227 230,252 144,227"
          fill="#EEF2FF"
          stroke="#C7D2FE"
          strokeWidth="1"
        />

        {/* Monitor stand */}
        <rect x="218" y="182" width="24" height="32" rx="4" fill="#CBD5E1" />
        <ellipse cx="230" cy="212" rx="28" ry="8" fill="#E2E8F0" stroke="#CBD5E1" />

        {/* Main white/silver desktop monitor */}
        <rect
          x="130"
          y="78"
          width="200"
          height="118"
          rx="14"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2.5"
        />
        <rect
          x="139"
          y="87"
          width="182"
          height="100"
          rx="8"
          fill="url(#monitor-bg)"
          stroke="#E2E8F0"
          strokeWidth="1"
        />
        <rect x="139" y="87" width="182" height="6" rx="3" fill={accent} />

        {/* Verified monitor typography */}
        <text
          x="154"
          y="112"
          fill={accent}
          fontSize="9"
          fontFamily="monospace"
          fontWeight="600"
        >
          AP STUDIO · {project.liveLabel.toUpperCase()}
        </text>
        <text
          x="154"
          y="140"
          fill="#0F172A"
          fontSize="24"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          {project.title}
        </text>
        <text
          x="154"
          y="158"
          fill="#475569"
          fontSize="10"
          fontFamily="sans-serif"
        >
          {project.subtitle}
        </text>
        <text
          x="154"
          y="176"
          fill="#64748B"
          fontSize="9"
          fontFamily="monospace"
        >
          {project.stack.slice(0, 4).join(" · ")}
        </text>

        {/* Secondary laptop (left) */}
        <g transform="translate(86, 152)">
          <polygon
            points="0,58 60,40 82,66 22,84"
            fill="#E2E8F0"
            stroke="#CBD5E1"
          />
          <polygon
            points="0,58 60,40 52,0 -8,18"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <polygon
            points="2,52 54,36 48,6 -4,22"
            fill="#EEF2FF"
          />
        </g>

        {/* Minimal keyboard & mouse */}
        <polygon
          points="214,220 264,234 244,244 194,230"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        <ellipse
          cx="286"
          cy="232"
          rx="10"
          ry="6"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />

        {/* Floating glass metric panel */}
        <g transform="translate(278, 34)">
          <rect
            x="0"
            y="0"
            width="148"
            height="48"
            rx="10"
            fill="#FFFFFF"
            fillOpacity="0.9"
            stroke={accent}
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="20"
            fill={accent}
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="600"
          >
            VERIFIED
          </text>
          <text
            x="14"
            y="36"
            fill="#0F172A"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {metricText.slice(0, 24)}
          </text>
        </g>

        {/* Floating glass repo panel */}
        <g transform="translate(34, 60)">
          <rect
            x="0"
            y="0"
            width="116"
            height="42"
            rx="10"
            fill="#FFFFFF"
            fillOpacity="0.88"
            stroke="#CBD5E1"
            strokeWidth="1.2"
          />
          <text
            x="12"
            y="18"
            fill="#64748B"
            fontSize="8"
            fontFamily="monospace"
          >
            GITHUB
          </text>
          <text
            x="12"
            y="32"
            fill="#0F172A"
            fontSize="10"
            fontWeight="600"
            fontFamily="monospace"
          >
            atharva-0605
          </text>
        </g>
      </svg>
    </div>
  );
}
