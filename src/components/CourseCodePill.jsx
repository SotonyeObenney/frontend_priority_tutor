import React from "react";

/**
 * Deterministic hash from a course code string so a given code
 * always renders with the same pill color (navy or pale-pill).
 */
export function hashCourseCode(code) {
  let hash = 0;
  for (let i = 0; i < code.length; i += 1) {
    hash = (hash * 31 + code.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Validates that a course code follows the strict format:
 * 3 letters, 1 space, 3 numbers (e.g., "MTH 202", "CSC 301").
 */
export const COURSE_CODE_REGEX = /^[A-Z]{3}\s\d{3}$/;

export function isValidCourseCode(code) {
  return COURSE_CODE_REGEX.test(code);
}

/**
 * Default real course codes for decorative scatter backgrounds.
 */
export const DEFAULT_SCATTER_CODES = [
  "MTH 202",
  "CSC 301",
  "IFT 211",
  "IFT 212",
  "INS 204",
  "MTH 102",
  "PHY 101",
  "CHM 102",
];

/**
 * Reusable solid flat course-code pill badge.
 * Alternates deterministically between navy and pill tokens.
 */
export function CourseCodePill({ code, className = "", style = {} }) {
  const normalized = String(code).trim().toUpperCase();
  const isNavy = hashCourseCode(normalized) % 2 === 0;

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium tracking-wide select-none whitespace-nowrap ${
        isNavy ? "bg-navy text-cream" : "bg-pill text-navy"
      } ${className}`}
      style={style}
    >
      {normalized}
    </span>
  );
}

const SCATTER_POSITIONS = [
  { top: "8%", left: "6%", rotate: -11 },
  { top: "14%", right: "7%", rotate: 9 },
  { top: "34%", left: "3%", rotate: 6 },
  { top: "42%", right: "4%", rotate: -8 },
  { bottom: "28%", left: "8%", rotate: -5 },
  { bottom: "18%", right: "9%", rotate: 12 },
  { bottom: "9%", left: "18%", rotate: 8 },
  { bottom: "11%", right: "20%", rotate: -10 },
];

/**
 * Decorative scattered course-code pills for hero, auth, empty-state,
 * or locked-content areas. Filters to valid "AAA 000" codes only.
 */
export function ScatterCoursePills({
  codes = DEFAULT_SCATTER_CODES,
  opacityClass = "opacity-40",
  className = "",
}) {
  const validCodes = codes
    .map((c) => String(c).trim().toUpperCase())
    .filter(isValidCourseCode);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${opacityClass} ${className}`}
    >
      {validCodes.slice(0, SCATTER_POSITIONS.length).map((code, idx) => {
        const pos = SCATTER_POSITIONS[idx];
        return (
          <CourseCodePill
            key={code}
            code={code}
            className="hidden sm:inline-flex absolute"
            style={{
              top: pos.top,
              bottom: pos.bottom,
              left: pos.left,
              right: pos.right,
              transform: `rotate(${pos.rotate}deg)`,
            }}
          />
        );
      })}
    </div>
  );
}

export default CourseCodePill;
