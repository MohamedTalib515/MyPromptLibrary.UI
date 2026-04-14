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
    <div className="card-base rounded-lg p-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">Create account</p>
      <h2 className="mt-3 text-3xl font-bold text-gray-900">Register</h2>
      <p className="mt-3 text-sm leading-6 text-gray-600">
        Set up your account and start building a personal library of reusable prompts.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-900">Name</span>
          <input
            required
            name="name"
            value={formValues.name}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-900">Email</span>
          <input
            required
            type="email"
            name="email"
            value={formValues.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-900">Password</span>
          <input
            required
            type="password"
            name="password"
            value={formValues.password}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-900">Confirm password</span>
          <input
            required
            type="password"
            name="confirmPassword"
            value={formValues.confirmPassword}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          />
        </label>

        <button
          type="submit"
          disabled={authLoading}
          className="w-full rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {authLoading ? "Creating account..." : "Register"}
        </button>
      </form>

      <p className="mt-6 text-sm text-gray-600">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">
          Log in
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
