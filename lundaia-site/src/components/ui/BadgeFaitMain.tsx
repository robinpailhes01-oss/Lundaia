/**
 * BadgeFaitMain — petit tampon circulaire rotatif "style luxe".
 *
 * - Cercle 80 px borduré sand, texte Cinzel courant sur la circonférence
 *   via <textPath> SVG.
 * - Animation rotation lente 20 s linear infinite (CSS pur, côté navigateur).
 * - Petit losange terra 8 px en plein centre.
 *
 * Composant 100 % statique (pas d'état), rendable côté serveur ou client.
 */

interface BadgeFaitMainProps {
  /** Taille en pixels (défaut 80). */
  size?: number;
  /** Couleur du texte circulaire (défaut muted). */
  textColor?: string;
  /** Couleur du cercle de contour (défaut sand). */
  strokeColor?: string;
  /** Couleur du losange central (défaut terra). */
  markColor?: string;
  /** className optionnelle pour positionner le badge dans son parent. */
  className?: string;
  /** style optionnel — utile pour positionner en absolute sur le Hero. */
  style?: React.CSSProperties;
}

const CIRCULAR_TEXT = "FAIT MAIN EN FRANCE · LUNDAÏA · ";

export default function BadgeFaitMain({
  size = 80,
  textColor = "#9B8070",
  strokeColor = "#DDD0B8",
  markColor = "#C26348",
  className,
  style,
}: BadgeFaitMainProps) {
  return (
    <div
      className={className}
      style={{
        display: "inline-block",
        width: size,
        height: size,
        position: "relative",
        ...style,
      }}
      aria-label="Fait main en France — Lundaïa"
      role="img"
    >
      <svg
        viewBox="0 0 80 80"
        width={size}
        height={size}
        className="badge-fait-main-spinner"
      >
        <defs>
          {/* Cercle invisible qui sert de rail au textPath */}
          <path
            id="badge-fait-main-circle"
            d="M 40,40 m -30,0 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0"
            fill="none"
          />
        </defs>

        {/* Cercle de contour */}
        <circle
          cx="40"
          cy="40"
          r="38"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.6"
        />

        {/* Texte circulaire */}
        <text
          fontSize="7"
          fill={textColor}
          fontFamily="var(--font-label), 'Cinzel', serif"
          letterSpacing="2"
          style={{ textTransform: "uppercase", fontWeight: 500 }}
        >
          <textPath href="#badge-fait-main-circle">
            {CIRCULAR_TEXT.repeat(2)}
          </textPath>
        </text>
      </svg>

      {/* Losange central — ne tourne PAS avec le cercle (hors SVG anim) */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 8,
          height: 8,
          background: markColor,
          transform: "translate(-50%, -50%) rotate(45deg)",
        }}
      />

      <style>{`
        @keyframes badge-fait-main-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .badge-fait-main-spinner {
          animation: badge-fait-main-rotate 20s linear infinite;
          transform-origin: center center;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .badge-fait-main-spinner { animation: none; }
        }
      `}</style>
    </div>
  );
}
