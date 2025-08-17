import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-gray-300 mt-10 py-12 px-6 backdrop-blur-md border-t border-zinc-800">
      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          {/* Logo */}
          <img
            src="/Princeverse.png"
            alt="PrinceVerse Logo"
            className="w-20 h-auto mb-3"
          />
          {/* Brand Name */}
          <h2 className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent font-extrabold text-2xl mb-3">
            PRINCEVERSE
          </h2>
          {/* Tagline */}
          <p className="text-sm leading-relaxed text-zinc-400 max-w-xs">
            Elevating your shopping experience with futuristic products and unmatched style.
            <br /> Shop the future, today.
          </p>
          {/* Social Icons */}
          <div className="flex items-center justify-center sm:justify-start gap-3 mt-5 flex-wrap">
            {[
              { Icon: Facebook, link: "#", gradient: "from-blue-500/40 to-blue-700/40" },
              { Icon: Twitter, link: "#", gradient: "from-sky-400/40 to-sky-700/40" },
              { Icon: Instagram, link: "#", gradient: "from-pink-500/40 to-orange-500/40" },
              { Icon: Youtube, link: "#", gradient: "from-red-500/40 to-red-700/40" },
            ].map(({ Icon, link, gradient }, i) => (
              <a
                key={i}
                href={link}
                className={`p-2 rounded-full bg-gradient-to-br ${gradient} hover:scale-110 transition-transform`}
              >
                <Icon className="text-white w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[
              { name: "Home", link: "/" },
              { name: "Shop", link: "/products" },
              { name: "Cart", link: "/cart" },
              { name: "Login", link: "/login" },
              { name: "Register", link: "/register" },
            ].map(({ name, link }) => (
              <li key={name}>
                <a href={link} className="hover:text-cyan-400 transition-colors">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold text-white mb-4">Top Categories</h3>
          <ul className="space-y-2 text-sm">
            {[
              { name: "Gadgets", link: "/category/gadgets" },
              { name: "Furniture", link: "/category/furniture" },
              { name: "Fashion", link: "/category/fashion" },
              { name: "Watches", link: "/category/watches" },
            ].map(({ name, link }) => (
              <li key={name}>
                <a href={link} className="hover:text-cyan-400 transition-colors">
                  {name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/categories"
                className="text-cyan-400 hover:underline transition-colors"
              >
                View All
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-center sm:text-left">
          <h3 className="font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li>
              Email:{" "}
              <a href="mailto:princeverse@tech.com" className="hover:text-cyan-400">
                princeverse@tech.com
              </a>
            </li>
            <li>
              Phone:{" "}
              <a href="tel:+2347012345678" className="hover:text-cyan-400">
                +234 701 234 5678
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/2347078468466"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline"
              >
                WhatsApp Support
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-xs text-gray-500 mt-12 border-t border-zinc-800 pt-5">
        &copy; {new Date().getFullYear()} PrinceVerse. Built with 💙 by PrinceCode. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
