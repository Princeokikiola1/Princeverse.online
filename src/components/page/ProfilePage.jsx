import React from "react";
import { motion } from "framer-motion";
import { Edit3, User } from "lucide-react";

export default function ProfilePage() {
  const user = {
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://i.pravatar.cc/150?img=12",
    joined: "Jan 15, 2023",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white p-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-8"
      >
        👤 My Profile
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-zinc-900/70 border border-zinc-700 rounded-2xl p-6 flex flex-col md:flex-row gap-6 shadow-lg shadow-cyan-500/10"
      >
        <img
          src={user.avatar}
          alt="Profile"
          className="w-32 h-32 rounded-full border-4 border-cyan-500 shadow-lg"
        />

        <div className="flex-1 space-y-3">
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-zinc-400">{user.email}</p>
          <p className="text-zinc-500 text-sm">Joined: {user.joined}</p>

          <button className="flex items-center gap-2 px-4 py-2 mt-3 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:scale-105 transition-all duration-300">
            <Edit3 size={16} /> Edit Profile
          </button>
        </div>
      </motion.div>
       {/* Main Content */}
      <main className="flex-1 p-8 mt-16 ml-20 sm:ml-24 md:ml-72 overflow-auto bg-zinc-900/80 rounded-l-3xl shadow-inner">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-10">
          <h1 className="text-5xl font-extrabold text-white">My Profile</h1>
          <p className="text-cyan-400 mt-2">
            Welcome back, <span className="font-semibold">{user?.displayName || "User"}</span>! Here’s your latest activity.
          </p>
        </motion.div>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
          {statCards.map(({ icon: Icon, color, label, value }, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="bg-zinc-800 rounded-2xl border border-cyan-700 p-6 flex flex-col items-center gap-4 shadow-lg">
              <Icon className={`w-6 h-6 ${color}`} />
              <span className="text-4xl font-extrabold">{value}</span>
              <span className="text-gray-400 uppercase">{label}</span>
            </motion.div>
          ))}
        </section>

        {/* Personal Info */}
        <section className="bg-zinc-800 p-8 rounded-3xl border border-cyan-700 mb-12 shadow-md max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-white mb-6 tracking-wide">Personal Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-gray-300">
            <p className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-cyan-400" aria-hidden="true" />
              <span className="select-text">{user?.phoneNumber || "Not provided"}</span>
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-cyan-400" aria-hidden="true" />
              <span className="select-text">{user?.address || "Not provided"}</span>
            </p>
            <p className="flex items-center gap-3">
              <Calendar className="w-6 h-6 text-cyan-400" aria-hidden="true" />
              <span>
                Joined:{" "}
                <time dateTime={user?.joinedDate || ""}>
                  {user?.joinedDate ? new Date(user.joinedDate).toLocaleDateString() : "Unknown"}
                </time>
              </span>
            </p>
          </div>
        </section>

        {/* Wishlist Preview */}
        <section className="bg-zinc-800 p-8 rounded-3xl border border-cyan-700 mb-12 shadow-md max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">Wishlist Preview</h2>
          {wishlist.length > 0 ? (
            <ul className="divide-y divide-cyan-700 text-gray-300">
              {wishlist.map(({ name, price }, i) => (
                <li key={i} onClick={() => navigate("/wishlist")} className="flex justify-between px-6 py-4 hover:bg-cyan-900 cursor-pointer">
                  <span>{name}</span>
                  <span className="font-semibold">{price}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 italic">Your wishlist is empty.</p>
          )}
        </section>

        {/* Orders */}
        <section className="bg-zinc-800 p-8 rounded-3xl border border-cyan-700 mb-12 shadow-md max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">Recent Orders</h2>
          {recentOrders.map(({ id, date, total, status }) => (
            <div key={id} className="flex justify-between bg-zinc-900 rounded-xl p-5 mb-3">
              <div>
                <p className="font-semibold">{id}</p>
                <p className="text-gray-400 text-sm">{date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-cyan-400">{total}</p>
                <p className={`text-sm font-semibold ${
                  status === "Delivered" ? "text-green-400" :
                  status === "Shipped" ? "text-blue-400" : "text-yellow-400"
                }`}>
                  {status}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Activity */}
        <section className="bg-zinc-800 p-8 rounded-3xl border border-cyan-700 shadow-md max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6">Recent Activity</h2>
          <ul className="space-y-3 text-gray-300">
            {activities.map(({ action, date }, i) => (
              <li key={i}>
                <span className="text-cyan-400">• </span>
                {action} <span className="text-gray-500 text-sm">({date})</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
