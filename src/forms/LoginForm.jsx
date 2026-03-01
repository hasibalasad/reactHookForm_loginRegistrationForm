import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import Field from "../components/Field";
import FieldSet from "../components/FieldSet";

export default function LoginForm() {
  const { register, handleSubmit, reset, formState, setError } = useForm();

  function handleLogin(formData) {
    const user = { email: "hartlessboy007@gmail.com", password: "123456789" };
    const found =
      user.email === formData.email && user.password === formData.password;
    if (!found) {
      setError("root.login", {
        type: "login",
        message: "Email or Password is incorrect",
      });
      return;
    }
    console.log(formData);
    reset();
  }

  return (
    <div
      className="min-h-screen w-full relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1607893378714-007fd47c8719?q=80&w=1920')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex justify-center items-center min-h-screen px-4">
        <div className="w-full max-w-md animate-slideUp text-white">
          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1 mb-4 bg-violet-500/10 border border-violet-500/30 rounded-full text-[11px] font-mono tracking-widest uppercase text-violet-400">
              ✦ Welcome Back
            </span>
            <h1 className="text-[2.6rem] font-extrabold tracking-tight leading-none mb-2 text-violet-50">
              Sign{" "}
              <span className="bg-linear-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                In
              </span>
            </h1>
            <p className="text-sm font-mono text-white/30">
              enter your credentials to continue
            </p>
          </div>

          <form onSubmit={handleSubmit(handleLogin)}>
            <FieldSet label="Login Details">
              <Field
                label="Email"
                htmlFor="email"
                error={formState.errors.email}
              >
                <input
                  {...register("email", {
                    required: { value: true, message: "Email is required" },
                  })}
                  type="email"
                  id="email"
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-violet-50 text-sm font-mono outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/60
                    ${formState.errors.email ? "border-pink-500/60" : "border-violet-500/20"}`}
                />
              </Field>

              <Field
                label="Password"
                htmlFor="password"
                error={formState.errors.password}
              >
                <input
                  {...register("password", {
                    required: { value: true, message: "Password is required" },
                    minLength: { value: 6, message: "Min 6 characters" },
                  })}
                  type="password"
                  id="password"
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-violet-50 text-sm font-mono outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/60
                    ${formState.errors.password ? "border-pink-500/60" : "border-violet-500/20"}`}
                />
              </Field>
            </FieldSet>

            {/* Root error */}
            {formState.errors.root?.login && (
              <div className="mb-4 px-4 py-3 bg-pink-500/10 border border-pink-500/30 rounded-xl text-pink-400 text-sm font-mono text-center">
                ⚠ {formState.errors.root.login.message}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-2xl text-white text-sm font-bold tracking-widest uppercase cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(139,92,246,0.4)] active:translate-y-0 border-0"
              style={{
                background: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
              }}
            >
              Login →
            </button>

            <p className="text-center mt-4 text-xs text-white/25 font-mono">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-violet-400 hover:text-violet-300 transition-colors"
              >
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
