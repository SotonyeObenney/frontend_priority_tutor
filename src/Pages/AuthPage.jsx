import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { apiFetch } from "../api";
import { useAuth } from "../context/AuthContext";
import StatusBanner from "../components/StautsBanner";
import { ScatterCoursePills } from "../components/CourseCodePill";

export async function loginLoader() {
  return apiFetch("auth/register", { method: "GET" });
}

// Placeholder options — real lists should come from the backend
// (supported universities table; faculty/department may be a
// dependent dropdown chain off the chosen university).
const FACULTIES = ["Computing", "Engineering", "Sciences"];
const DEPARTMENTS = [
  "Software Engineering",
  "Computer Science",
  "Information Technology",
];
const LEVELS = ["100", "200", "300", "400", "500"];

function Field({ label, children }) {
  return (
    <div className="mb-3">
      <label className="block text-xs text-gray-500 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full h-9 border border-gray-300 rounded-lg px-3 text-sm text-navy bg-white placeholder:text-gray-400 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/20 transition-colors";

export default function AuthPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [tab, setTab] = useState("login");

  const [universities, setUniversities] = useState([]);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [universitiesLoading, setUniversitiesLoading] = useState(true);
  const from = location.state?.from?.pathname || "/videos";

  useEffect(() => {
    async function loadUniversities() {
      try {
        const data = await apiFetch("auth/register", { method: "GET" });
        setUniversities(data.universities);
        return data;
      } catch (err) {
        console.error("Failed to load universities", err);
      } finally {
        setUniversitiesLoading(false);
      }
    }
    loadUniversities();
  }, []);

  useEffect(() => {
    if (!error) return undefined;
    const timer = setTimeout(() => {
      setError("");
    }, 5000);
    return () => clearTimeout(timer);
  }, [error]);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    full_name: "",
    email: "",
    university_id: "",
    faculty: "",
    department: "",
    level: "",
    password: "",
    confirm_password: "",
  });

  async function handleLoginSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await login(loginForm);
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.message);
    }
    setIsSubmitting(false);
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await register(registerForm);
    if (result.success) {
      const data = await login({
        email: registerForm.email,
        password: registerForm.password,
      });
      if (data.success) {
        setIsSubmitting(false);
        navigate(from, { replace: true });
        return;
      }
    } else {
      setError(result.message);
    }
    setIsSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <ScatterCoursePills />

      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-gray-200 px-8 pt-8 pb-7">
        <p className="text-sm font-medium text-navy tracking-wide mb-6">
          Priority Tutor
        </p>

        <div className="flex gap-6 border-b border-gray-200 mb-5">
          <button
            type="button"
            onClick={() => setTab("login")}
            className={`pb-2.5 text-xl font-medium border-b-2 transition-colors ${
              tab === "login"
                ? "text-navy border-navy"
                : "text-gray-400 border-transparent"
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => setTab("register")}
            className={`pb-2.5 text-xl font-medium border-b-2 transition-colors ${
              tab === "register"
                ? "text-navy border-navy"
                : "text-gray-400 border-transparent"
            }`}
          >
            Register
          </button>
        </div>

        {tab === "login" ? (
          <form onSubmit={handleLoginSubmit}>
            {error && <StatusBanner errorType="Login" errorMessage={error} />}

            <Field label="Email">
              <input
                type="email"
                placeholder="example@email.com"
                className={inputClass}
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, email: e.target.value })
                }
              />
            </Field>
            <Field label="Password">
              <input
                type="password"
                placeholder="Enter your password"
                className={inputClass}
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
              />
            </Field>

            <p className="text-right mb-4">
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-gold hover:opacity-80 transition-opacity"
              >
                Forgot password?
              </Link>
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-10 rounded-lg bg-navy text-cream text-sm font-medium hover:bg-navy/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? "Logging in..." : "Log in"}
            </button>

            <p className="text-sm text-gray-500 text-center mt-4">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => setTab("register")}
                className="font-medium text-gold hover:opacity-80 transition-opacity"
              >
                Register now
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit}>
            {error && (
              <StatusBanner errorType="Register" errorMessage={error} />
            )}
            <Field label="Full name">
              <input
                required
                type="text"
                placeholder="Chidinma Okafor"
                className={inputClass}
                value={registerForm.full_name}
                onChange={(e) =>
                  setRegisterForm({
                    ...registerForm,
                    full_name: e.target.value,
                  })
                }
              />
            </Field>
            <Field label="Email">
              <input
                required
                type="email"
                placeholder="example@email.com"
                className={inputClass}
                value={registerForm.email}
                onChange={(e) =>
                  setRegisterForm({ ...registerForm, email: e.target.value })
                }
              />
            </Field>
            <Field label="University">
              <select
                required
                className={inputClass}
                value={registerForm.university_id}
                onChange={(e) =>
                  setRegisterForm({
                    ...registerForm,
                    university_id: e.target.value,
                  })
                }
              >
                <option value="" disabled>
                  {universitiesLoading
                    ? "Loading..."
                    : "Select your university"}
                </option>
                {universities.map((u) => (
                  <option key={u.university_id} value={u.university_id}>
                    {u.university_name}
                  </option>
                ))}
              </select>
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Faculty">
                <select
                  required
                  className={inputClass}
                  value={registerForm.faculty}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      faculty: e.target.value,
                    })
                  }
                >
                  <option value="" disabled>
                    Select
                  </option>
                  {FACULTIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Department">
                <select
                  required
                  className={inputClass}
                  value={registerForm.department}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      department: e.target.value,
                    })
                  }
                >
                  <option value="" disabled>
                    Select
                  </option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Level">
              <select
                required
                className={inputClass}
                value={registerForm.level}
                onChange={(e) =>
                  setRegisterForm({ ...registerForm, level: e.target.value })
                }
              >
                <option value="" disabled>
                  Select
                </option>
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </Field>

            <div className="grid grid-cols-2 gap-3 mb-1">
              <Field label="Password">
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  className={inputClass}
                  value={registerForm.password}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      password: e.target.value,
                    })
                  }
                />
              </Field>
              <Field label="Confirm">
                <input
                  type="password"
                  placeholder="Re-enter password"
                  className={inputClass}
                  value={registerForm.confirm_password}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      confirm_password: e.target.value,
                    })
                  }
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-10 rounded-lg bg-navy text-cream text-sm font-medium mt-4 hover:bg-navy/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? "Creating account..." : "Create account"}
            </button>

            <p className="text-sm text-gray-500 text-center mt-4">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setTab("login")}
                className="font-medium text-gold hover:opacity-80 transition-opacity"
              >
                Log in
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
