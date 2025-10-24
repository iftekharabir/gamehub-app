import React, { useState } from "react";
import { auth, googleProvider } from "../firebase";
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";

const Register = ({ setUser }) => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name, photoURL });
      setUser(userCredential.user);
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleGoogleRegister = async () => {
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
        onSubmit={handleRegister}
        className="bg-gray-900/90 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-700"
      >
        <h1 className="text-3xl font-extrabold text-yellow-400 mb-6 text-center drop-shadow-lg">
          Register
        </h1>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-4 py-3 mb-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition w-full"
          required
        />

        <input
          type="text"
          placeholder="Photo URL"
          value={photoURL}
          onChange={(e) => setPhotoURL(e.target.value)}
          className="px-4 py-3 mb-2 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition w-full"
        />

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
          Register
        </button>

        <button
          type="button"
          onClick={handleGoogleRegister}
          className="w-full py-3 mb-4 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 flex items-center justify-center gap-2 hover:bg-gray-700 transition shadow-md"
        >
          <img
            src="https://i.ibb.co.com/03R3CPd/CITYPNG-COM-Google-Logo-Icon-Gsuite-HD-3000x3000.png"
            alt="Google Logo"
            className="h-5 w-5"
          />
          Register with Google
        </button>

        {/* 🟡 Login link */}
        <div className="text-center text-sm">
          <span className="text-gray-300">Already have an account? </span>
          <Link
            to="/login"
            className="text-yellow-400 hover:text-yellow-300 hover:underline font-medium transition"
          >
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
