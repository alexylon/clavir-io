import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function GitHub(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.32-1.28-1.67-1.28-1.67-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.27-5.24-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .97-.31 3.17 1.18a11.05 11.05 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.74.11 3.03.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.37-5.25 5.65.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function Cube(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m12 2.5 9 5v9l-9 5-9-5v-9l9-5Z" />
      <path d="m3.5 7.5 8.5 5 8.5-5" />
      <path d="M12 12.5V21" />
    </svg>
  );
}

export function Book(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M2.5 4H8a4 4 0 0 1 4 4v12.5a3 3 0 0 0-3-3H2.5V4Z" />
      <path d="M21.5 4H16a4 4 0 0 0-4 4v12.5a3 3 0 0 1 3-3h6.5V4Z" />
    </svg>
  );
}

const EU_BLUE = "#003399";
const EU_GOLD = "#FFCC00";
// The flag's 3:2 shape, in drawing units.
const EU_FLAG_WIDTH = 36;
const EU_FLAG_HEIGHT = 24;
const EU_FLAG_CORNER = 3;
const EU_STAR_COUNT = 12;
// The flag rules: the stars sit on a circle whose radius is 1/3 of the flag's height.
const EU_RING_RADIUS = EU_FLAG_HEIGHT / 3;
// The rules make each star 1/18 of the height; these are larger so they stay visible at icon size.
const EU_STAR_OUTER = EU_FLAG_HEIGHT / 12;
// A regular five-pointed star: the inner points sit at this share of the outer radius.
const EU_STAR_INNER = EU_STAR_OUTER * 0.382;

function starPoints(cx: number, cy: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? EU_STAR_OUTER : EU_STAR_INNER;
    const a = ((i * 36 - 90) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

const EU_STARS = Array.from({ length: EU_STAR_COUNT }, (_, k) => {
  const a = (k * 2 * Math.PI) / EU_STAR_COUNT;
  return starPoints(
    EU_FLAG_WIDTH / 2 + EU_RING_RADIUS * Math.sin(a),
    EU_FLAG_HEIGHT / 2 - EU_RING_RADIUS * Math.cos(a),
  );
});

/** The EU flag in its official colours, `height` pixels tall. */
export function EuFlag({
  height = 18,
  ...props
}: Omit<IconProps, "width" | "height" | "viewBox"> & { height?: number }) {
  return (
    <svg
      {...props}
      width={(height * EU_FLAG_WIDTH) / EU_FLAG_HEIGHT}
      height={height}
      viewBox={`0 0 ${EU_FLAG_WIDTH} ${EU_FLAG_HEIGHT}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width={EU_FLAG_WIDTH} height={EU_FLAG_HEIGHT} rx={EU_FLAG_CORNER} fill={EU_BLUE} />
      <g fill={EU_GOLD}>
        {EU_STARS.map((points) => (
          <polygon key={points} points={points} />
        ))}
      </g>
    </svg>
  );
}

/** Gearlets' gear (the one on gearlets.com, rounded to a tenth of a unit), cut through at the
    hub, in the current text colour. */
const GEARLETS_GEAR =
  "M-15.7 -32.3Q-13.8 -33.3 -11.7 -33.9L-10.5 -34.3Q-8.4 -35 -8.1 -37.2L-7.6 -41.7Q-7 -46.5 -2.2 -46.5L2.2 -46.5Q7 -46.5 7.6 -41.7L8.1 -37.2Q8.4 -35 10.5 -34.3L11.7 -33.9Q13.8 -33.3 15.7 -32.3L16.9 -31.7Q18.8 -30.7 20.5 -32L24.1 -34.8Q27.9 -37.8 31.3 -34.4L34.4 -31.3Q37.8 -27.9 34.9 -24.1L32.1 -20.5Q30.7 -18.8 31.7 -16.8L32.3 -15.7Q33.3 -13.8 33.9 -11.7L34.3 -10.5Q35 -8.4 37.2 -8.1L41.7 -7.6Q46.5 -7 46.5 -2.2L46.5 2.2Q46.5 7 41.7 7.6L37.2 8.1Q35 8.4 34.3 10.5L33.9 11.7Q33.3 13.8 32.3 15.7L31.7 16.9Q30.7 18.8 32.1 20.5L34.9 24.1Q37.8 27.9 34.4 31.3L31.3 34.4Q27.9 37.8 24.1 34.9L20.5 32.1Q18.8 30.7 16.9 31.7L15.7 32.3Q13.8 33.3 11.7 33.9L10.5 34.3Q8.4 35 8.1 37.2L7.6 41.7Q7 46.5 2.2 46.5L-2.2 46.5Q-7 46.5 -7.6 41.7L-8.1 37.2Q-8.4 35 -10.5 34.3L-11.7 33.9Q-13.8 33.3 -15.7 32.3L-16.8 31.7Q-18.8 30.7 -20.5 32.1L-24.1 34.9Q-27.9 37.8 -31.3 34.4L-34.4 31.3Q-37.8 27.9 -34.8 24.1L-32 20.5Q-30.7 18.8 -31.7 16.9L-32.3 15.7Q-33.3 13.8 -33.9 11.7L-34.3 10.5Q-35 8.4 -37.2 8.1L-41.7 7.6Q-46.5 7 -46.5 2.2L-46.5 -2.2Q-46.5 -7 -41.7 -7.6L-37.2 -8.1Q-35 -8.4 -34.3 -10.5L-33.9 -11.7Q-33.3 -13.8 -32.3 -15.7L-31.7 -16.8Q-30.7 -18.8 -32 -20.5L-34.8 -24.1Q-37.8 -27.9 -34.4 -31.3L-31.3 -34.4Q-27.9 -37.8 -24.1 -34.8L-20.5 -32Q-18.8 -30.7 -16.8 -31.7Z M12 0A12 12 0 1 0 -12 0A12 12 0 1 0 12 0Z";

export function Gear(props: IconProps) {
  return (
    <svg viewBox="-52 -52 104 104" fill="currentColor" aria-hidden="true" {...props}>
      <path d={GEARLETS_GEAR} fillRule="evenodd" />
    </svg>
  );
}
