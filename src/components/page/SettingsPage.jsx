import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Moon,
  Sun,
  Shield,
  User,
  Globe,
  CreditCard,
  Truck,
  Heart,
  Gift,
  RotateCcw,
  Package,
  Lock,
  X,
} from "lucide-react";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("en");
  const [wishlistPublic, setWishlistPublic] = useState(false);
  const [marketingEmails, setMarketingEmails] = useState(true);
  const [activeModal, setActiveModal] = useState(null); // null or modal key

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const ToggleSwitch = ({ checked, onChange, colorClass }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only peer"
      />
      <div
        className={`w-11 h-6 bg-gray-600 rounded-full peer-checked:${colorClass} transition-all duration-300`}
      ></div>
      <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-all duration-300 peer-checked:translate-x-full"></div>
    </label>
  );

  const Modal = ({ title, colorClass, onClose, children }) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-zinc-900 p-6 rounded-2xl border border-zinc-700 w-full max-w-md"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className={`text-xl font-bold ${colorClass}`}>{title}</h2>
          <X className="cursor-pointer hover:text-red-500" onClick={onClose} />
        </div>
        {children}
      </motion.div>
    </motion.div>
  );

  const toggleSettings = [
    {
      icon: <Bell />,
      label: "Notifications",
      value: notifications,
      onChange: () => setNotifications(!notifications),
      colorClass: "bg-cyan-500",
    },
    {
      icon: darkMode ? <Moon /> : <Sun />,
      label: "Dark Mode",
      value: darkMode,
      onChange: () => setDarkMode(!darkMode),
      colorClass: "bg-purple-500",
    },
    {
      icon: <Heart />,
      label: "Public Wishlist",
      value: wishlistPublic,
      onChange: () => setWishlistPublic(!wishlistPublic),
      colorClass: "bg-pink-500",
    },
    {
      icon: <Gift />,
      label: "Marketing Emails",
      value: marketingEmails,
      onChange: () => setMarketingEmails(!marketingEmails),
      colorClass: "bg-yellow-500",
    },
  ];

  const modalSettings = [
    { icon: <Shield />, label: "Two-Factor Authentication", key: "2fa", colorClass: "text-purple-400", action: "Setup" },
    { icon: <Lock />, label: "Change Password", key: "password", colorClass: "text-cyan-400", action: "Update" },
    { icon: <CreditCard />, label: "Payment Methods", key: "payment", colorClass: "text-cyan-400", action: "Manage" },
    { icon: <Truck />, label: "Shipping Addresses", key: "shipping", colorClass: "text-cyan-400", action: "Manage" },
    { icon: <Package />, label: "Order Preferences", key: "order", colorClass: "text-cyan-400", action: "Manage" },
    { icon: <RotateCcw />, label: "Return & Refund Preferences", key: "return", colorClass: "text-cyan-400", action: "Manage" },
    { icon: <User />, label: "Edit Profile", key: "profile", colorClass: "text-cyan-400", action: "Manage" },
  ];

  const modalContent = {
    password: (
      <>
        <input type="password" placeholder="Current Password" className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700" />
        <input type="password" placeholder="New Password" className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700" />
        <button className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg">Save Changes</button>
      </>
    ),
    "2fa": (
      <>
        <p className="text-sm text-gray-400 mb-4">Scan the QR code or enter the code manually.</p>
        <div className="bg-zinc-800 p-4 rounded-lg mb-3 text-center">📷 QR Code</div>
        <input type="text" placeholder="Enter 6-digit code" className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700" />
        <button className="w-full py-2 bg-purple-500 hover:bg-purple-600 rounded-lg">Verify & Enable</button>
      </>
    ),
    payment: (
      <>
        <input type="text" placeholder="Card Number" className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700" />
        <input type="text" placeholder="Expiry Date" className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700" />
        <button className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg">Save</button>
      </>
    ),
    shipping: (
      <>
        <input type="text" placeholder="Full Name" className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700" />
        <input type="text" placeholder="Street Address" className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700" />
        <input type="text" placeholder="City" className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700" />
        <button className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg">Save</button>
      </>
    ),
    order: (
      <>
        <label className="flex items-center gap-2 mb-3">
          <input type="checkbox" /> Notify me about order updates
        </label>
        <label className="flex items-center gap-2 mb-3">
          <input type="checkbox" /> Auto-reorder frequently purchased items
        </label>
        <button className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg">Save</button>
      </>
    ),
    return: (
      <>
        <select className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700">
          <option>Refund to original payment method</option>
          <option>Refund as store credit</option>
        </select>
        <button className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg">Save</button>
      </>
    ),
    profile: (
      <>
        <input type="text" placeholder="Full Name" className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700" />
        <input type="email" placeholder="Email" className="w-full mb-3 p-2 bg-zinc-800 rounded-lg border border-zinc-700" />
        <button className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg">Save</button>
      </>
    ),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white p-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-8"
      >
        ⚙️ Account Settings
      </motion.h1>

      <div className="space-y-6">
        {/* Toggle Settings */}
        {toggleSettings.map((item, i) => (
          <motion.div
            key={item.label}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between p-4 bg-zinc-900/70 border border-zinc-700 rounded-xl"
          >
            <div className="flex items-center gap-3">{item.icon} {item.label}</div>
            <ToggleSwitch
              checked={item.value}
              onChange={item.onChange}
              colorClass={item.colorClass}
            />
          </motion.div>
        ))}

        {/* Language */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: toggleSettings.length * 0.1 }}
          className="flex items-center justify-between p-4 bg-zinc-900/70 border border-zinc-700 rounded-xl"
        >
          <div className="flex items-center gap-3">
            <Globe /> Language
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-zinc-800 text-white border border-zinc-600 rounded-lg px-3 py-1 focus:ring-2 focus:ring-cyan-400"
          >
            <option value="en">English</option>
            <option value="fr">Français</option>
            <option value="es">Español</option>
          </select>
        </motion.div>

        {/* Modal Trigger Settings */}
        {modalSettings.map((item, i) => (
          <motion.div
            key={item.key}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: (toggleSettings.length + 1 + i) * 0.1 }}
            className="flex items-center justify-between p-4 bg-zinc-900/70 border border-zinc-700 rounded-xl cursor-pointer hover:bg-zinc-800"
            onClick={() => setActiveModal(item.key)}
          >
            <div className="flex items-center gap-3">{item.icon} {item.label}</div>
            <span className={`${item.colorClass} hover:underline`}>{item.action}</span>
          </motion.div>
        ))}
      </div>

      {/* Active Modal */}
      <AnimatePresence>
        {activeModal && (
          <Modal
            title={modalSettings.find(m => m.key === activeModal)?.label}
            colorClass={modalSettings.find(m => m.key === activeModal)?.colorClass}
            onClose={() => setActiveModal(null)}
          >
            {modalContent[activeModal]}
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}
