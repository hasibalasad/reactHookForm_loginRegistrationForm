import { Controller, useFieldArray, useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import Field from "../components/Field";
import FieldSet from "../components/FieldSet";
import InputNumber from "../components/InputNumber";

export default function RegistrationForm() {
  const { register, handleSubmit, reset, formState, control } = useForm();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "socials",
  });

  function handleRegister(formData) {
    // console.log(formData);
    if (confirm("Are you sure? if yes, click OK and check your console.")) {
      console.log(formData);
    }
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
      <div className="relative z-10 flex justify-center items-start min-h-screen px-4 py-12 text-white">
        <div className="w-full max-w-lg animate-slideUp">
          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1 mb-4 bg-violet-500/10 border border-violet-500/30 rounded-full text-[11px] font-mono tracking-widest uppercase text-violet-400">
              ✦ New Account
            </span>
            <h1 className="text-[2.6rem] font-extrabold tracking-tight leading-none mb-2 text-violet-50">
              Join the{" "}
              <span className="bg-linear-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                Network
              </span>
            </h1>
            <p className="text-sm font-mono text-white/30">
              fill in your details to get started
            </p>
          </div>

          <form onSubmit={handleSubmit(handleRegister)}>
            {/* Basic Details */}
            <FieldSet label="Basic Details">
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
                label="Full Name"
                htmlFor="fname"
                error={formState.errors.fname}
              >
                <input
                  {...register("fname", {
                    required: { value: true, message: "Full name is required" },
                  })}
                  type="text"
                  id="fname"
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-violet-50 text-sm font-mono outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/60
                    ${formState.errors.fname ? "border-pink-500/60" : "border-violet-500/20"}`}
                />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Age" error={formState.errors.age}>
                  <Controller
                    name="age"
                    control={control}
                    render={({ field }) => {
                      return (
                        <InputNumber
                          {...field}
                          className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-violet-50 text-sm font-mono outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/60
                      ${formState.errors.age ? "border-pink-500/60" : "border-violet-500/20"}`}
                        />
                      );
                    }}
                    rules={{
                      required: {
                        value: true,
                        message: "Age is required",
                      },
                      max: {
                        value: 100,
                        message: "U cant't over 100",
                      },
                    }}
                  />
                </Field>

                <Field
                  label="Password"
                  htmlFor="password"
                  error={formState.errors.password}
                >
                  <input
                    {...register("password", {
                      required: {
                        value: true,
                        message: "Password is required",
                      },
                      minLength: { value: 6, message: "Min 6 characters" },
                    })}
                    type="password"
                    id="password"
                    placeholder="••••••••"
                    className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-violet-50 text-sm font-mono outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/60
                      ${formState.errors.password ? "border-pink-500/60" : "border-violet-500/20"}`}
                  />
                </Field>
              </div>
            </FieldSet>

            {/* Social Handles */}
            <FieldSet label="Social Handles">
              {fields.length === 0 && (
                <p className="text-center text-white/20 text-sm font-mono py-2 mb-2">
                  No socials added yet
                </p>
              )}

              {fields.map((field, index) => (
                <div
                  key={field.id}
                  className="grid grid-cols-[1fr_1fr_auto] gap-3 items-end p-4 mb-3 bg-white/2 border border-violet-500/10 rounded-xl animate-fadeIn"
                >
                  <Field label="Platform" htmlFor={`socials-name-${index}`}>
                    <input
                      {...register(`socials[${index}].name`)}
                      type="text"
                      id={`socials-name-${index}`}
                      placeholder="Twitter"
                      className="w-full px-4 py-3 bg-white/5 border border-violet-500/20 rounded-xl text-violet-50 text-sm font-mono outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/60"
                    />
                  </Field>
                  <Field label="URL" htmlFor={`socials-url-${index}`}>
                    <input
                      {...register(`socials[${index}].url`)}
                      type="text"
                      id={`socials-url-${index}`}
                      placeholder="https://..."
                      className="w-full px-4 py-3 bg-white/5 border border-violet-500/20 rounded-xl text-violet-50 text-sm font-mono outline-none transition-all duration-200 focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500/60"
                    />
                  </Field>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="mb-0.5 px-3 py-3 bg-pink-500/10 border border-pink-500/30 rounded-xl text-pink-400 text-sm cursor-pointer hover:bg-pink-500/20 transition-all duration-200"
                  >
                    ✕
                  </button>
                </div>
              ))}

              <div className="h-px bg-linear-to-r from-transparent via-violet-500/30 to-transparent my-3" />

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => append({ name: "", url: "" })}
                  className="flex items-center gap-2 px-5 py-2.5 bg-violet-500/10 border border-violet-500/30 rounded-xl text-violet-400 text-sm font-mono cursor-pointer hover:bg-violet-500/20 transition-all duration-200"
                >
                  + Add Social Handle
                </button>
              </div>
            </FieldSet>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl text-white text-sm font-bold tracking-widest uppercase cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(139,92,246,0.4)] active:translate-y-0 border-0"
              style={{
                background: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
              }}
            >
              Create Account →
            </button>

            <p className="text-center mt-4 text-xs text-white/25 font-mono">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-violet-400 hover:text-violet-300 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
