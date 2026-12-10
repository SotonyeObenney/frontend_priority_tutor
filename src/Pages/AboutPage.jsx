import { Link } from "react-router-dom";

/*
  Assumes your Tailwind config already defines the design-system tokens:
  navy, gold, cream, pill, success, danger (and Inter as the default sans).
*/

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

function isNavyPill(code) {
  let h = 0;
  for (let i = 0; i < code.length; i++) h = (h * 31 + code.charCodeAt(i)) >>> 0;
  return h % 2 === 0;
}

export default function About() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-navy">
      {/* Public-style nav: logo + links, no search/auth state */}

      <main className="relative flex flex-1 flex-col items-center py-16 px-5 overflow-hidden">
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

        <div className="relative z-10 w-full max-w-4xl flex flex-col gap-8">
          {/* Main Content Card */}
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-10 md:px-12 md:py-14 shadow-none">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-navy">
                Peer-led learning that works.
              </h1>
              <p className="mt-6 text-lg text-gray-500">
                Priority Tutor connects university students with top-performing
                peers who have already mastered the exact courses they are
                taking. We believe the most effective way to learn is from
                someone who recently sat in your exact seat, took the same
                exams, and figured out how to succeed.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-cream p-6 text-center">
                <h3 className="text-lg font-bold text-navy">
                  Need help with a course?
                </h3>
                <p className="mt-2 text-sm text-gray-500 mb-6">
                  Find real university tutors who know your curriculum inside
                  and out.
                </p>
                {/* Gold CTA for primary audience action */}
                <Link
                  to="/videos"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-gold px-6 text-sm font-medium text-navy w-full sm:w-auto"
                >
                  Find a Video Now!
                </Link>
              </div>

              {/* Bounded success green section for the secondary recruitment audience */}
              <div className="rounded-2xl bg-[#2E9E5B] p-6 text-center text-cream">
                <h3 className="text-lg font-bold text-cream">
                  Aced your classes?
                </h3>
                <p className="mt-2 text-sm opacity-90 mb-6">
                  Get paid to share your knowledge and help your peers succeed.
                </p>
                <Link
                  to="/tutors/apply"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-white px-6 text-sm font-medium text-[#2E9E5B] w-full sm:w-auto"
                >
                  Become a tutor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
