import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "./contexts/AuthContext";
import { useCart } from "./contexts/CartContext";
import { useWishlist } from "./contexts/Wishlist";
import { useNavigate, Link } from "react-router-dom";
import {
  Camera, Award, LogOut, ShoppingBag, Heart, Settings,
  Package, ShieldCheck, Calendar, MapPin, Phone
} from "lucide-react";
import Orders from "./OrdersPage";
import SettingPage from "./SettingsPage";
import Security from "./SecurityPage";
import { useOrders } from "./contexts/OrdersContext";

const ProfileDashboard = () => {
  const { user, logout } = useAuth();
  const { wishlist } = useWishlist();
  const { cart } = useCart();
  const navigate = useNavigate();
   const { orders } = useOrders();

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  const [activeTab, setActiveTab] = useState("Profile");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [profileImage, setProfileImage] = useState(user?.photoURL || "/default-avatar.png");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (user?.uid) {
      const savedImage = localStorage.getItem(`profileImage_${user.uid}`);
      if (savedImage) {
        setProfileImage(savedImage);
      }
    }
  }, [user]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
      if (user?.uid) {
        localStorage.setItem(`profileImage_${user.uid}`, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const defaultOrders = [
    { id: "#1234", date: "2025-08-01", total: "$120.50", status: "Delivered" },
    { id: "#1235", date: "2025-08-05", total: "$89.99", status: "Shipped" },
    { id: "#1236", date: "2025-08-08", total: "$45.00", status: "Processing" },
  ];

  const defaultActivity = [
    { action: "Added Smart Watch to wishlist", date: "Aug 10, 2025" },
    { action: "Placed order #1236", date: "Aug 8, 2025" },
    { action: "Reviewed 'Wireless Headphones'", date: "Aug 5, 2025" },
  ];

  const [recentOrders] = useState(defaultOrders);
  const [activities] = useState(defaultActivity);

  const navLinks = [
    { label: "Profile", icon: Package },
    { label: "Orders", icon: ShoppingBag },
    { label: "Wishlist", icon: Heart },
    { label: "Settings", icon: Settings },
    { label: "Security", icon: ShieldCheck },
  ];

const statCards = [
  { icon: Package, color: "text-cyan-400", label: "Orders", value: orders.length },
  { icon: Heart, color: "text-pink-400", label: "Wishlist", value: wishlist.length },
  { icon: ShoppingBag, color: "text-green-400", label: "Cart Items", value: cart.length },
];

  const renderContent = () => {
    switch (activeTab) {
      case "Profile":
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-12"
          >
            {/* Header */}
            <div>
              <h1 className="text-5xl font-extrabold text-white tracking-wide">
                My Profile
              </h1>
              <p className="text-cyan-400 mt-2">
                Welcome back,{" "}
                <span className="font-semibold">{user?.displayName || "User"}</span>!
              </p>
            </div>

            {/* Stats */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {statCards.map(({ icon: Icon, color, label, value }, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    scale: 1.07,
                    boxShadow: "0 0 20px rgba(0,255,255,0.7)",
                  }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="bg-gradient-to-br from-zinc-800/80 via-zinc-900 to-black 
                             rounded-2xl border border-cyan-500/40 p-6 flex flex-col 
                             items-center gap-4 shadow-[0_0_15px_rgba(0,255,255,0.15)]"
                >
                  <Icon className={`w-7 h-7 ${color} drop-shadow-[0_0_6px_rgba(0,255,255,0.6)]`} />
                  <span className="text-4xl font-extrabold tracking-wide">{value}</span>
                  <span className="text-gray-400 uppercase text-sm tracking-wider">{label}</span>
                </motion.div>
              ))}
            </section>
            {/* Personal Info */}
<section
  className="bg-gradient-to-br from-zinc-800/60 via-zinc-900/50 to-black/40 
             p-8 rounded-3xl border border-cyan-700/50 shadow-[0_0_20px_rgba(0,255,255,0.15)]
             backdrop-blur-xl max-w-4xl mx-auto mb-12"
>
  <h2 className="text-2xl font-bold text-white mb-6 tracking-widest uppercase">
    Personal Information
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
    {/* Phone */}
    <motion.div
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 15px rgba(0,255,255,0.3)",
      }}
      className="flex items-center gap-3 bg-zinc-900/50 p-4 rounded-xl 
                 border border-cyan-700/40 shadow-inner"
    >
      <Phone className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_6px_rgba(0,255,255,0.6)] animate-pulse" />
      <span className="select-text text-gray-300">
        {user?.phoneNumber || "Not provided"}
      </span>
    </motion.div>

    {/* Address */}
    <motion.div
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 15px rgba(0,255,255,0.3)",
      }}
      className="flex items-center gap-3 bg-zinc-900/50 p-4 rounded-xl 
                 border border-cyan-700/40 shadow-inner"
    >
      <MapPin className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_6px_rgba(0,255,255,0.6)]" />
      <span className="select-text text-gray-300">
        {user?.address || "Not provided"}
      </span>
    </motion.div>

    {/* Joined Date */}
    <motion.div
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 15px rgba(0,255,255,0.3)",
      }}
      className="flex items-center gap-3 bg-zinc-900/50 p-4 rounded-xl 
                 border border-cyan-700/40 shadow-inner"
    >
      <Calendar className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_6px_rgba(0,255,255,0.6)]" />
      <span className="text-gray-300">
        Joined:{" "}
        <time dateTime={user?.joinedDate || ""}>
          {user?.joinedDate
            ? new Date(user.joinedDate).toLocaleDateString()
            : "Unknown"}
        </time>
      </span>
    </motion.div>
  </div>
</section>


            {/* Orders Preview */}
        <section className="bg-zinc-800/60 p-6 rounded-2xl border border-cyan-700 shadow-md">
      <h2 className="text-2xl font-semibold mb-4">History</h2>
      {orders.length > 0 ? (
        orders.map(({ id, date, total, status }) => (
          <motion.div
            key={id}
            whileHover={{ scale: 1.02 }}
            className="flex justify-between bg-zinc-900/60 rounded-xl p-5 mb-3 
                       border border-cyan-800/50 shadow-md cursor-pointer hover:border-cyan-400"
          >
           <Link to={`/orders/${id}`} className="flex justify-between w-full p-5">
              <div>
                <p className="font-semibold">{id}</p>
                <p className="text-gray-400 text-sm">{date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-cyan-400">{total}</p>
                <p
                  className={`text-sm font-semibold ${
                    status === "Delivered"
                      ? "text-green-400"
                      : status === "Shipped"
                      ? "text-blue-400"
                      : "text-yellow-400"
                  }`}
                >
                  {status}
                </p>
              </div>
            </Link>
          </motion.div>
        ))
      ) : (
        <p className="text-gray-400">No orders found.</p>
      )}
    </section>

            {/* Recent Activity */}
            <section className="bg-zinc-800/60 p-6 rounded-2xl border border-cyan-700 shadow-md">
              <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
              <ul className="space-y-3 text-gray-300">
                {activities.map(({ action, date }, i) => (
                  <li key={i} className="hover:text-cyan-300 transition">
                    <span className="text-cyan-400">•</span> {action}{" "}
                    <span className="text-gray-500 text-sm">({date})</span>
                  </li>
                ))}
              </ul>
            </section>
          </motion.div>
        );

      case "Orders":
        return <Orders />;
     case "Wishlist":
  return (
    <section className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-white tracking-widest uppercase">
        Your Wishlist
      </h1>

      {wishlist.length > 0 ? (
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-gradient-to-br from-zinc-800/60 via-zinc-900/50 to-black/40
                     backdrop-blur-xl border border-cyan-700/50 
                     shadow-[0_0_25px_rgba(0,255,255,0.1)] divide-y divide-cyan-800"
        >
          {wishlist.map(({ name, price, description }, i) => (
            <motion.li
              key={i}
              whileHover={{
                scale: 1.02,
                backgroundColor: "rgba(0,255,255,0.05)",
                boxShadow: "0 0 12px rgba(0,255,255,0.2)",
              }}
              className="flex justify-between items-center px-6 py-4 transition rounded-lg cursor-pointer"
              title={description || ""}
            >
              <span className="text-gray-200 font-medium tracking-wide">
                {name}
              </span>
              <span className="font-semibold text-cyan-300 drop-shadow-[0_0_6px_rgba(0,255,255,0.5)]">
                {price}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      ) : (
        <div className="flex flex-col items-center gap-3 text-gray-400 italic bg-zinc-900/50 p-8 rounded-2xl border border-cyan-700/40 shadow-inner">
          <Heart className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_8px_rgba(0,255,255,0.5)] animate-pulse" />
          Your wishlist is empty. Add some products you love!
        </div>
      )}
    </section>
  );

      case "Settings":
        return <SettingPage />;
      case "Security":
        return <Security />;
      default:
        return null;
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white flex">
  {/* Sidebar */}
  <aside
    className="fixed left-0 top-16 h-[calc(100%-4rem)] w-20 sm:w-24 md:w-72 
               bg-gradient-to-b from-zinc-900/70 via-zinc-950/60 to-black/50 
               backdrop-blur-xl border-r border-cyan-900/40 
               shadow-[0_0_30px_rgba(0,255,255,0.08)] flex flex-col z-40"
  >
    {/* Profile Section */}
    <div className="flex flex-col items-center mt-6 relative">
      <div className="relative group">
        <div className="absolute inset-0 rounded-full border-2 border-cyan-400/40 animate-spin-slow"></div>
        <img
          src={profileImage}
          alt="User Avatar"
          className="w-16 h-16 rounded-full border-2 border-cyan-400/70 
                     shadow-[0_0_15px_rgba(0,255,255,0.5)] 
                     group-hover:scale-105 transition cursor-pointer relative z-10"
        />
        <button
          onClick={() => fileInputRef.current.click()}
          className="absolute bottom-1 right-1 bg-cyan-500 rounded-full p-1 
                     hover:bg-cyan-600 transition z-20"
        >
          <Camera className="w-4 h-4 text-white" />
        </button>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>
      <h2 className="hidden md:block text-lg font-semibold text-cyan-100 mt-3">
        {user?.displayName || "User"}
      </h2>
      <p className="hidden md:block text-gray-400 text-xs">{user?.email}</p>
      <div className="hidden md:flex items-center gap-1 mt-1 text-yellow-400 text-xs font-semibold">
        <Award className="w-4 h-4" /> {user?.membershipLevel || "Member"}
      </div>
    </div>

    <div className="hidden sm:block border-b border-cyan-900/40 my-5"></div>

    {/* Navigation */}
    <nav className="flex flex-col gap-3 flex-grow px-2 sm:px-3">
      {navLinks.map(({ label, icon: Icon }) => (
        <button
          key={label}
          onClick={() => setActiveTab(label)}
          className={`flex items-center justify-center sm:justify-start gap-3 px-3 py-2.5 
                     rounded-lg font-medium transition-all duration-300 relative overflow-hidden
            ${
              activeTab === label
                ? "bg-cyan-500/25 text-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.5)]"
                : "text-cyan-100 hover:bg-cyan-500/15 hover:shadow-[0_0_10px_rgba(0,255,255,0.3)]"
            }`}
        >
          <Icon className="w-6 h-6" />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </nav>

    <div className="hidden sm:block border-t border-cyan-900/40 my-4"></div>

    {/* Logout */}
    <button
      onClick={() => setShowLogoutModal(true)}
      className="flex items-center justify-center sm:justify-start gap-3 px-3 py-2.5 
                 rounded-lg border border-red-500/60 text-red-300 font-semibold 
                 hover:bg-red-500/20 hover:shadow-[0_0_12px_rgba(255,0,0,0.4)] mb-4 mx-2 transition"
    >
      <LogOut className="w-6 h-6" />
      <span className="hidden sm:inline">Log Out</span>
    </button>
  </aside>

  {/* Main */}
  <main
    className="flex-1 p-8 mt-16 ml-20 sm:ml-24 md:ml-72 overflow-auto 
               bg-gradient-to-tr from-zinc-900/85 via-black/70 to-zinc-950/80
               backdrop-blur-lg rounded-l-3xl shadow-inner"
  >
    <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
  </main>

  {/* Logout Modal */}
  {showLogoutModal && (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
        className="bg-zinc-900/95 p-8 rounded-2xl border border-cyan-700 
                   shadow-[0_0_25px_rgba(0,255,255,0.15)] max-w-sm w-full text-center"
      >
        <h2 className="text-xl font-bold text-white mb-4">Confirm Logout</h2>
        <p className="text-gray-400 mb-6">Are you sure you want to log out?</p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg border border-red-500/60 text-red-300 font-semibold 
                       hover:bg-red-500/20 transition"
          >
            Yes, Log Out
          </button>
          <button
            onClick={() => setShowLogoutModal(false)}
            className="px-4 py-2 rounded-lg border border-gray-500/60 text-gray-300 font-semibold 
                       hover:bg-gray-600/20 transition"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </div>
  )}
</div>

  );
};

export default ProfileDashboard;
