import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../page/contexts/AuthContext";
import { useCart } from "../page/contexts/CartContext";
import { useWishlist } from "../page/contexts/Wishlist";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ShoppingBag, Heart, ShieldCheck } from "lucide-react";

const AuthPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { register, login, allUsers } = useAuth();
  const { clearCart, addToCart } = useCart();
  const { clearWishlist, addToWishlist } = useWishlist();
  const isSignUp = location.pathname === "/register";

  const [savedUser, setSavedUser] = useState(null);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [modal, setModal] = useState({ show: false, message: "", callback: null });

  useEffect(() => {
    const storedUserJson = localStorage.getItem("user");
    if (storedUserJson && storedUserJson !== "undefined" && storedUserJson !== "null") {
      setSavedUser(JSON.parse(storedUserJson));
    }
  }, []);

  const loadUserCart = (user) => {
    if (!user?.email) return;
    const savedCart = JSON.parse(localStorage.getItem(`cart_${user.email}`)) || [];
    clearCart();
    savedCart.forEach((item) => addToCart(item));
  };

  const loadUserWishlist = (user) => {
    if (!user?.uid && !user?.email) return;
    const key = `wishlist_${user.uid || user.email}`;
    const savedWishlist = JSON.parse(localStorage.getItem(key)) || [];
    clearWishlist();
    savedWishlist.forEach((item) => addToWishlist(item));
  };

  const showModal = (message, callback) => {
    setModal({ show: true, message, callback });
  };

  useEffect(() => {
    if (modal.show) {
      const timer = setTimeout(() => {
        setModal({ show: false, message: "", callback: null });
        if (modal.callback) modal.callback();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [modal]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignUp) {
      if (!fullName) return alert("Please enter your full name");
      if (!phoneNumber) return alert("Please enter your phone number");
      if (!address) return alert("Please enter your address");
      if (password !== confirmPassword) return alert("Passwords do not match");

      const userData = {
        uid: crypto.randomUUID(),
        displayName: fullName,
        email,
        phoneNumber,
        address,
        password,
        joinedDate: new Date().toISOString(),
      };

      const success = register(userData);
      if (success) {
        loadUserCart(userData);
        loadUserWishlist(userData);
        showModal("Account Created! Welcome to our store 🎉", () => navigate("/"));
      } else {
        alert("User already exists with this email.");
      }
    } else {
      const existingUser = allUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (!existingUser) {
        alert("Invalid email or password.");
        return navigate("/register");
      }

      login(existingUser);
      loadUserCart(existingUser);
      loadUserWishlist(existingUser);
      showModal("Login Successful! Happy Shopping 🛒", () => navigate("/"));
    }
  };

  const handleContinue = () => {
    login(savedUser);
    loadUserCart(savedUser);
    loadUserWishlist(savedUser);
    showModal("Welcome Back!", () => navigate("/"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-950 via-black to-zinc-900 px-4 relative pt-24">
      
      {/* Logo + Tagline */}
      <div className="absolute top-24 left-1/2 transform -translate-x-1/2 text-center">
        <div className="flex items-center justify-center gap-2 text-white text-2xl font-bold">
          <ShoppingBag className="text-cyan-400" size={28} />
          PRINCEVERSE
        </div>
        <p className="text-gray-400 text-sm">Your one-stop shop for everything</p>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {modal.show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative bg-gradient-to-tr from-cyan-500 via-blue-500 to-purple-600 rounded-2xl shadow-2xl p-8 w-80 flex flex-col items-center text-white text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4"
              >
                <span className="text-cyan-500 text-3xl font-bold animate-pulse">✓</span>
              </motion.div>
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-xl font-semibold mb-2"
              >
                Success!
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-sm text-white/90"
              >
                {modal.message}
              </motion.p>
              <button
                onClick={() => {
                  setModal({ show: false, message: "", callback: null });
                  if (modal.callback) modal.callback();
                }}
                className="absolute top-3 right-3 text-white hover:text-gray-200 transition"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="backdrop-blur-lg bg-zinc-900/60 shadow-neon rounded-3xl p-10 w-full max-w-md border border-cyan-500/30 mt-40"
      >
        <h1 className="text-3xl font-extrabold text-white text-center mb-8 neon-text">
          {isSignUp ? "Create your shopping account" : "Sign in to continue shopping"}
        </h1>

        {savedUser && !isSignUp && (
          <div className="mb-6 p-4 bg-zinc-800/60 border border-cyan-500/40 rounded-xl text-center neon-glow">
            <p className="text-white mb-2">
              Continue as <span className="font-bold">{savedUser.displayName}</span>?
            </p>
            <button
              onClick={handleContinue}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white px-4 py-2 rounded-lg w-full transition neon-button"
            >
              Continue
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {isSignUp && (
            <>
              <FloatingInput label="Full Name" value={fullName} setValue={setFullName} />
              <FloatingInput label="Phone Number" value={phoneNumber} setValue={setPhoneNumber} />
              <FloatingInput label="Delivery Address" value={address} setValue={setAddress} />
            </>
          )}

          <FloatingInput label="Email Address" value={email} setValue={setEmail} type="email" />
          <FloatingInput label="Password" value={password} setValue={setPassword} type="password" />
          {isSignUp && (
            <FloatingInput label="Confirm Password" value={confirmPassword} setValue={setConfirmPassword} type="password" />
          )}

          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-cyan-500 hover:to-blue-500 text-white px-4 py-3 rounded-xl w-full font-bold neon-button transition-all"
          >
            {isSignUp ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="text-gray-400 mt-6 text-center">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
          <Link
            to={isSignUp ? "/login" : "/register"}
            className="text-cyan-400 hover:text-cyan-300 hover:underline transition"
          >
            {isSignUp ? "Login" : "Register"}
          </Link>
        </p>

        {/* Trust badges */}
        <div className="flex justify-center gap-4 mt-6 text-gray-400 text-sm">
          <div className="flex items-center gap-1"><ShieldCheck size={16} className="text-cyan-400" /> Secure Checkout</div>
          <div className="flex items-center gap-1"><ShoppingBag size={16} className="text-cyan-400" /> Fast Delivery</div>
          <div className="flex items-center gap-1"><Heart size={16} className="text-cyan-400" /> Wishlist Ready</div>
        </div>
      </motion.div>
    </div>
  );
};

const FloatingInput = ({ label, value, setValue, type = "text" }) => {
  return (
    <div className="relative w-full">
      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder=" "
        className="peer w-full p-4 rounded-xl bg-zinc-800/60 text-white outline-none border border-cyan-500/30 focus:border-cyan-400 transition"
      />
      <label className="absolute left-4 top-4 text-gray-400 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-cyan-400 peer-focus:text-sm">
        {label}
      </label>
    </div>
  );
};

export default AuthPage;
