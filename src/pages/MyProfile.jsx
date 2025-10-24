import React, { useState } from "react";
import { auth, } from "../firebase";
import { updateProfile } from "firebase/auth";

const MyProfile = ({ user, setUser }) => {
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpdate = async () => {
    if (!auth.currentUser) return;
    setLoading(true);
    try {
      await updateProfile(auth.currentUser, { displayName: name, photoURL });
      // update parent state
      setUser({ ...auth.currentUser });
      setMessage("Profile updated successfully!");
    } catch (err) {
      setMessage("Error updating profile: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 px-4 py-12">
      <div className="bg-gray-900/90 backdrop-blur-md p-8 rounded-3xl shadow-xl w-full max-w-md border border-gray-700">
        <h1 className="text-3xl font-extrabold text-yellow-400 mb-6 text-center drop-shadow-lg">
          My Profile
        </h1>

        <div className="flex flex-col items-center mb-6">
          <img
            src={photoURL || "https://via.placeholder.com/96"}
            alt="profile"
            className="w-24 h-24 rounded-full mb-4 border-2 border-yellow-400 shadow-md object-cover"
          />
          <span className="text-gray-200 text-lg font-semibold">{name || "User"}</span>
        </div>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition w-full"
          />
          <input
            type="text"
            value={photoURL}
            onChange={(e) => setPhotoURL(e.target.value)}
            placeholder="Photo URL"
            className="px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition w-full"
          />
        </div>

        <button
          onClick={handleUpdate}
          disabled={loading}
          className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold hover:from-yellow-500 hover:to-yellow-600 transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Updating..." : "Update Information"}
        </button>

        {message && (
          <p className="mt-4 text-center text-green-400 font-semibold">{message}</p>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
