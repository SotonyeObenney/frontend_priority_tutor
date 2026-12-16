import { CheckCircle2, User, Eye, ArrowLeft, ArrowRight } from "lucide-react";
import { ReviewsSection } from "./ReviewsSection";
import { useNavigate } from "react-router-dom";

function hashCode(str = "") {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

function CourseBadge({ code }) {
  const isNavy = hashCode(code) % 2 === 0;
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-semibold ${
        isNavy ? "bg-navy text-cream" : "bg-pill text-navy"
      }`}
    >
      {code}
    </span>
  );
}

function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatViews(n) {
  return new Intl.NumberFormat("en-US").format(n);
}

export default function VideoUnlocked({
  video = {
    VIDEO_ID: "njX2bu-_Vw4",
    course_code: "TST 101",
    description: "This is a test video for development purposes",
    id: 27,
    is_owner: false,
    price: 2000.0,
    title: "Test Video",
    tutor: "Ifeoluwa",
    has_review: true,
    view_count: 1204,
    reviews: [],
  },
  onBack = () => {},
  onNext = null,
  onSubmitReview = () => {},
}) {
  const reviews = video.reviews ?? [];
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  const navigate = useNavigate();

  function goToTutor() {
    navigate(`/tutors/${video.tutor_user_id}`);
  }

  return (
    <div className="min-h-screen bg-cream px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-3xl">
        {/* Success banner */}
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-success/30 bg-success/10 px-4 py-3.5 sm:items-center">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success sm:mt-0" />
          <div>
            <p className="text-sm font-semibold text-success">
              Payment successful &bull; Access granted
            </p>
            <p className="mt-0.5 text-sm text-gray-500">
              You paid {formatNaira(video.price)} for this video &mdash; it's
              yours to watch anytime.
            </p>
          </div>
        </div>

        {/* Video card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
          {/* Responsive 16:9 wrapper with padding-bottom fallback so it never collapses */}
          <div className="relative z-10 aspect-video w-full overflow-hidden bg-navy">
            <iframe
              className="absolute inset-0 block h-full w-full border-0"
              style={{ width: "100%", height: "100%" }}
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${video.VIDEO_ID}?playsinline=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="space-y-4 p-5 sm:p-6">
            <CourseBadge code={video.course_code} />

            <h1 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {video.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-gray-500">
              <button
                type="button"
                onClick={goToTutor}
                className="flex items-center gap-2 rounded-lg text-navy hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                <User className="h-4 w-4" />
                <span>Tutor: {video.tutor}</span>
              </button>
              {typeof video.view_count === "number" && (
                <div className="flex items-center gap-1.5">
                  <Eye className="h-4 w-4" />
                  <span>{formatViews(video.view_count)} views</span>
                </div>
              )}
            </div>

            <p className="border-t border-gray-100 pt-4 text-[15px] leading-relaxed text-gray-600">
              {video.description}
            </p>
          </div>
        </div>

        {/* Reviews */}
        <ReviewsSection
          reviews={reviews}
          averageRating={averageRating}
          isOwner={video.is_owner}
          hasPurchased={true}
          hasReview={video.has_review}
          onSubmitReview={onSubmitReview}
        />

        {/* Navigation */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 text-sm font-semibold text-navy transition-colors hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to course dashboard
          </button>

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className="flex h-10 items-center justify-center gap-2 rounded-lg bg-navy px-4 text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
            >
              Next lesson
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
