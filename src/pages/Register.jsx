import React, { useState } from "react";
import { auth, googleProvider } from "../firebase";
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

const Register = ({ setUser }) => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // simple password check
  const validatePassword = (pass) => {
    if (!/[A-Z]/.test(pass)) return "Need 1 uppercase letter";
    if (!/[a-z]/.test(pass)) return "Need 1 lowercase letter";
    if (pass.length < 6) return "Password min 6 chars";
    return null;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const err = validatePassword(password);
    if (err) return toast.error(err);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name, photoURL });
      setUser(userCredential.user);
      toast.success("Registered!");
      navigate("/");
    } catch (err) {
      toast.error("Failed: " + err.message);
    }
  };

  const handleGoogleRegister = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
      toast.success("Google registered!");
      navigate("/");
    } catch (err) {
      toast.error("Google failed: " + err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-950 px-4">
      <form onSubmit={handleRegister} className="bg-gray-900/90 backdrop-blur-md p-8 rounded-2xl w-full max-w-md border border-gray-700">
        <h1 className="text-3xl font-extrabold text-yellow-400 mb-6 text-center">Create an Account</h1>

        <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="input-field" required />
        <input type="text" placeholder="Photo URL (optional)" value={photoURL} onChange={(e) => setPhotoURL(e.target.value)} className="input-field" />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" required />

        <button type="submit" className="btn-primary mb-3">Register</button>

        <button type="button" onClick={handleGoogleRegister} className="btn-google mb-4 flex items-center justify-center gap-2">
          <img src="https://i.ibb.co.com/03R3CPd/CITYPNG-COM-Google-Logo-Icon-Gsuite-HD-3000x3000.png" alt="Google Logo" className="h-5 w-5" />
          Register with Google
        </button>

        <div className="text-center text-sm">
          <span className="text-gray-400">Already have an account? </span>
          <Link to="/login" className="text-yellow-400 hover:text-yellow-300 hover:underline font-medium">Login</Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
