import { GraduationCap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

/*
  Assumes your Tailwind config already defines the design-system tokens:
  navy, gold, cream, pill (and Inter as the default sans).
*/

// Real course codes as the decorative material, positioned around the edges
// so they never sit behind the text. rotate is in degrees.
const SCATTER = [
  { code: "MTH 102", top: "12%", left: "6%", rotate: -8 },
  { code: "CSC 201", top: "24%", left: "74%", rotate: 6 },
  { code: "PHY 101", top: "68%", left: "9%", rotate: 5 },
  { code: "MTH 202", top: "78%", left: "70%", rotate: -6 },
  { code: "DTS 304", top: "10%", left: "58%", rotate: -4 },
  { code: "GST 111", top: "84%", left: "36%", rotate: 8 },
  { code: "STA 211", top: "46%", left: "86%", rotate: -9 },
  { code: "ENG 201", top: "44%", left: "2%", rotate: 9 },
];

// Same deterministic hash idea as the video-card badge: the code string
// decides navy-fill vs pale-fill, so a given code always looks the same.
// If you already have this helper in the project, import it instead.
function isNavyPill(code) {
  let h = 0;
  for (let i = 0; i < code.length; i++) h = (h * 31 + code.charCodeAt(i)) >>> 0;
  return h % 2 === 0;
}

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col bg-cream text-navy">
      {/* Simple public-style nav: logo + one link, no search, no auth state */}
      <header className="flex items-center justify-between px-5 py-4 md:px-10">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5">
          <Link
            to="/"
            className="flex items-center gap-2 text-lg font-extrabold"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg text-white bg-navy">
              <GraduationCap className="h-5 w-5 " />
            </span>
            Priority Tutor
          </Link>
        </div>
      </header>

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-16">
        {/* Scatter-pill motif: decorative only */}
        <div
          className="pointer-events-none absolute inset-0 hidden sm:block"
          aria-hidden="true"
        >
          {SCATTER.map(({ code, top, left, rotate }) => {
            const navy = isNavyPill(code);
            return (
              <span
                key={code}
                style={{ top, left, transform: `rotate(${rotate}deg)` }}
                className={`absolute rounded-full px-3 py-1.5 text-xs font-medium ${
                  navy ? "bg-navy text-cream" : "bg-pill text-navy"
                }`}
              >
                {code}
              </span>
            );
          })}
        </div>

        <div className="relative w-full max-w-md rounded-2xl border border-gray-200 bg-white px-6 py-10 text-center md:px-10">
          <p className="text-sm font-medium text-gray-500">Error 404</p>
          <h1 className="mt-2 text-7xl font-bold tracking-tight text-navy">
            404
          </h1>
          <h2 className="mt-4 text-xl font-bold tracking-tight text-navy">
            We couldn't find that page
          </h2>
          <p className="mt-2 text-gray-500">
            The link may be broken, or the page may have moved. Let's get you
            back to your courses.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              to="/"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-navy px-5 text-sm font-medium text-cream"
            >
              Back to home
            </Link>
            <button
              type="button"
              onClick={() =>
                window.history.length > 1 ? navigate(-1) : navigate("/")
              }
              className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-300 bg-transparent px-5 text-sm font-medium text-navy"
            >
              Go back
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
