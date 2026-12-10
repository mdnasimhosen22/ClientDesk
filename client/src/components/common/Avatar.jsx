const COLORS = [
  "#0e7c7b",
  "#4b5fa8",
  "#8a5a9e",
  "#a8603b",
  "#3f7d58",
  "#a1484f",
  "#5a6b78",
];

const hash = (s = "") =>
  [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const initials = (name = "") =>
  name
    .replace(/^Dr\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");

export default function Avatar({ name, size = 36 }) {
  return (
    <span
      className="avatar"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: COLORS[hash(name) % COLORS.length],
      }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}
