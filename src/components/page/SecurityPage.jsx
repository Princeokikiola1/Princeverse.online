import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Bell,
  Timer,
  Laptop,
  Download,
  Power,
  ShieldCheck,
  ChevronDown,
  X,
} from "lucide-react";

// ===== FUTURISTIC SECURITY PAGE =====
export default function SecurityPage() {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [loginNotifications, setLoginNotifications] = useState(true);
  const [logoutMinutes, setLogoutMinutes] = useState(15);
  const [savingTimer, setSavingTimer] = useState(false);
  const [expandLogins, setExpandLogins] = useState(false);
  const [showTerminateModal, setShowTerminateModal] = useState(false);
  const [toasts, setToasts] = useState([]);

  const loginHistory = useMemo(
    () => [
      { location: "New York, USA", device: "Chrome on Windows", date: "Aug 10, 2025" },
      { location: "London, UK", device: "Safari on iPhone", date: "Aug 9, 2025" },
      { location: "Berlin, Germany", device: "Firefox on Linux", date: "Aug 5, 2025" },
      { location: "Tokyo, Japan", device: "Edge on Windows", date: "Jul 30, 2025" },
      { location: "Sydney, AUS", device: "Chrome on Android", date: "Jul 24, 2025" },
    ],
    []
  );

  const addToast = (msg, type = "success") => {
    const id = crypto.randomUUID?.() ?? String(Math.random());
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  };

  const handleDownloadData = () => {
    const data = {
      user: { id: "demo-123", email: "you@example.com" },
      preferences: { emailAlerts, loginNotifications, logoutMinutes },
      logins: loginHistory,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.download = "account-data.json";
    a.href = url;
    a.click();
    URL.revokeObjectURL(url);
    addToast("🚀 Data export initiated", "info");
  };

  const handleSaveTimer = () => {
    if (!Number.isFinite(Number(logoutMinutes)) || Number(logoutMinutes) < 1) {
      addToast("Please enter a valid number of minutes (>= 1).", "warning");
      return;
    }
    setSavingTimer(true);
    setTimeout(() => {
      setSavingTimer(false);
      addToast("Auto-logout timer updated.", "success");
    }, 700);
  };

  const confirmTerminate = () => {
    setShowTerminateModal(false);
    setTimeout(() => {
      addToast("All sessions except this one have been terminated.", "success");
    }, 350);
  };

  const Card = ({ children, glow }) => (
    <motion.div
      whileHover={{
        scale: 1.015,
        boxShadow: `0 0 30px ${glow}`,
      }}
      className="p-6 bg-zinc-900/50 backdrop-blur-lg border border-white/10 rounded-2xl transition-all"
    >
      {children}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-zinc-900 text-white p-6 relative overflow-hidden">
      {/* Glow background elements */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-[140px]" />

      <motion.h1
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-10 text-center animate-pulse"
      >
        🛡️ Security Center
      </motion.h1>

      <div className="max-w-5xl mx-auto grid gap-6">
        {/* Toggles */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card glow="rgba(34,211,238,0.35)">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Mail className="text-cyan-400" /> Email Alerts
                </h3>
                <p className="text-sm text-gray-400 mt-1">Receive emails about sign-ins & security events.</p>
              </div>
              <Switch
                checked={emailAlerts}
                onChange={(v) => {
                  setEmailAlerts(v);
                  addToast(`Email alerts ${v ? "enabled" : "disabled"}.`, "info");
                }}
                onColorClass="peer-checked:bg-cyan-500"
              />
            </div>
          </Card>

          <Card glow="rgba(168,85,247,0.35)">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Bell className="text-purple-400" /> Login Notifications
                </h3>
                <p className="text-sm text-gray-400 mt-1">Get notified when a new device logs in.</p>
              </div>
              <Switch
                checked={loginNotifications}
                onChange={(v) => {
                  setLoginNotifications(v);
                  addToast(`Login notifications ${v ? "enabled" : "disabled"}.`, "info");
                }}
                onColorClass="peer-checked:bg-purple-500"
              />
            </div>
          </Card>
        </div>

        {/* Auto Logout */}
        <Card glow="rgba(34,197,94,0.35)">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Timer className="text-green-400" /> Auto-Logout Timer
              </h3>
              <p className="text-sm text-gray-400 mt-1">Automatically log out after inactivity.</p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                value={logoutMinutes}
                onChange={(e) => setLogoutMinutes(e.target.value)}
                className="w-24 px-3 py-2 bg-zinc-800/80 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-green-500"
              />
              <span className="text-gray-400 text-sm">minutes</span>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleSaveTimer}
                disabled={savingTimer}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400"
              >
                {savingTimer ? "Saving..." : "Save"}
              </motion.button>
            </div>
          </div>
        </Card>

        {/* Login History */}
        <Card glow="rgba(99,102,241,0.35)">
          <button
            onClick={() => setExpandLogins((v) => !v)}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <Laptop className="text-indigo-400" />
              <span className="font-semibold text-lg">Recent Login Activity</span>
            </div>
            <motion.div animate={{ rotate: expandLogins ? 180 : 0 }}>
              <ChevronDown />
            </motion.div>
          </button>

          <AnimatePresence>
            {expandLogins && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mt-4"
              >
                <ul className="divide-y divide-zinc-800 rounded-xl bg-zinc-900/30">
                  {loginHistory.map((s, i) => (
                    <li key={i} className="flex items-center justify-between p-4 text-sm text-gray-300">
                      <span>{s.device} — {s.location}</span>
                      <span className="text-gray-500">{s.date}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card glow="rgba(59,130,246,0.35)">
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
              <Download className="text-blue-400" /> Download My Data
            </h3>
            <p className="text-sm text-gray-400 mb-4">Export your account data as JSON.</p>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleDownloadData}
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400"
            >
              Download Data
            </motion.button>
          </Card>

          <Card glow="rgba(244,63,94,0.35)">
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
              <Power className="text-rose-400" /> Terminate All Sessions
            </h3>
            <p className="text-sm text-gray-400 mb-4">Sign out of all devices except this one.</p>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowTerminateModal(true)}
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-400 hover:to-pink-400"
            >
              Terminate Sessions
            </motion.button>
          </Card>
        </div>
      </div>

      {/* Terminate Modal */}
      <AnimatePresence>
        {showTerminateModal && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="w-full max-w-md bg-zinc-900/90 backdrop-blur-xl border border-zinc-700 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold">Terminate All Sessions?</h4>
                <button onClick={() => setShowTerminateModal(false)} className="hover:bg-zinc-800 p-1 rounded-lg">
                  <X />
                </button>
              </div>
              <p className="text-sm text-gray-400 mb-6">
                This will sign you out on all other devices and browsers.
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowTerminateModal(false)}
                  className="px-4 py-2 rounded-lg border border-zinc-700 hover:bg-zinc-800"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmTerminate}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-rose-500 to-pink-500"
                >
                  Terminate
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toasts */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className={`px-4 py-3 rounded-xl border backdrop-blur-md ${
                t.type === "success"
                  ? "bg-emerald-500/20 border-emerald-500/40"
                  : t.type === "info"
                  ? "bg-blue-500/20 border-blue-500/40"
                  : t.type === "warning"
                  ? "bg-amber-500/20 border-amber-500/40"
                  : "bg-rose-500/20 border-rose-500/40"
              }`}
            >
              <div className="text-sm">{t.msg}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Switch({ checked, onChange, onColorClass }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="sr-only peer"
      />
      <span className={`block w-11 h-6 bg-zinc-700 rounded-full transition-colors duration-300 ${onColorClass}`} />
      <span className="absolute left-0.5 top-0.5 w-5 h-5 rounded-full bg-white transition-transform duration-300 peer-checked:translate-x-5" />
    </label>
  );
}
