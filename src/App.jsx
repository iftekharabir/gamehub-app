import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import GameDetails from "./pages/GameDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyProfile from "./pages/MyProfile";
import ForgetPassword from "./pages/ForgetPassword";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

// Loader component
const PageLoader = () => (
  <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
    <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Wrapper to track route changes
const RouteChangeTracker = ({ children }) => {
  const location = useLocation();
  const [pageLoading, setPageLoading] = useState(false);

  useEffect(() => {
    setPageLoading(true);
    const timer = setTimeout(() => setPageLoading(false), 400); // spinner দেখানোর সময়
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <>
      {pageLoading && <PageLoader />}
      {children}
    </>
  );
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Firebase Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-yellow-400 text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <Router>
      <RouteChangeTracker>
        <Navbar user={user} logout={logout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game/:id" element={<GameDetails user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
          <Route
            path="/my-profile"
            element={<MyProfile user={user} setUser={setUser} />}
          />
          <Route path="/forget-password" element={<ForgetPassword />} />
        </Routes>
        <Footer />
      </RouteChangeTracker>
    </Router>
  );
}

export default App;
