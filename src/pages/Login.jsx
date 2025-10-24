import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";

const Login = ({ setUser }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      setUser(userCredential.user);
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-gray-900/90 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-700"
      >
        <h1 className="text-3xl font-extrabold text-yellow-400 mb-6 text-center drop-shadow-lg">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="px-4 py-3 mb-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition w-full"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="px-4 py-3 mb-4 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition w-full"
          required
        />

        <button
          type="submit"
          className="w-full py-3 mb-3 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold hover:from-yellow-500 hover:to-yellow-600 transition shadow-md"
        >
          Login
        </button>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full py-3 mb-3 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 flex items-center justify-center gap-2 hover:bg-gray-700 transition shadow-md"
        >
          <img
            src="https://i.ibb.co.com/03R3CPd/CITYPNG-COM-Google-Logo-Icon-Gsuite-HD-3000x3000.png"
            className="w-5 h-5"
            alt="Google Logo"
          />
          Login with Google
        </button>

        {/* Forget Password & Register Links */}
        <div className="flex justify-between items-center mt-3 text-sm">
          <Link
            to={`/forget-password?email=${encodeURIComponent(email)}`}
            className="text-yellow-400 hover:underline"
          >
            Forgot Password?
          </Link>

          <Link
            to="/register"
            className="text-gray-300 hover:text-yellow-400 hover:underline transition"
          >
            New here? Register
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
