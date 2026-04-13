import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getErrorMessage } from "../utils/helpers";

function RegisterPage() {
  const navigate = useNavigate();
  const { register, authLoading } = useAuth();
  const toast = useToast();
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formValues.password !== formValues.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      const result = await register({
        name: formValues.name,
        email: formValues.email,
        password: formValues.password,
      });

      if ("token" in result && result.token) {
        toast.success("Account created successfully.");
        navigate("/dashboard", { replace: true });
        return;
      }

      toast.success("Account created successfully. Please log in.");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to create account."));
    }
  };

  return (
    <div className="glass-panel rounded-[2rem] border border-white/10 p-8 shadow-soft">
      <p className="text-xs uppercase tracking-[0.35em] text-brand-200/80">Create account</p>
      <h2 className="mt-3 text-3xl font-semibold text-white">Register</h2>
      <p className="mt-3 text-sm leading-6 text-slate-300">
        Set up your account and start building a personal library of reusable prompts.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Name</span>
          <input
            required
            name="name"
            value={formValues.name}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-brand-400"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Email</span>
          <input
            required
            type="email"
            name="email"
            value={formValues.email}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-brand-400"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Password</span>
          <input
            required
            type="password"
            name="password"
            value={formValues.password}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-brand-400"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-200">Confirm password</span>
          <input
            required
            type="password"
            name="confirmPassword"
            value={formValues.confirmPassword}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-brand-400"
          />
        </label>

        <button
          type="submit"
          disabled={authLoading}
          className="w-full rounded-2xl bg-brand-500 px-5 py-3 font-medium text-white transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {authLoading ? "Creating account..." : "Register"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-400">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-brand-200 hover:text-brand-100">
          Log in
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
