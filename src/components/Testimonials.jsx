import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

const testimonials = [
  {
    name: "Jane Doe",
    title: "Product Designer",
    image: "/profile.webp",
    quote: "PrinceVerse transformed our digital presence with style and speed.",
  },
  {
    name: "Michael Smith",
    title: "CTO, InnovateX",
    image: "/profile.webp",
    quote: "We got exactly what we envisioned — even better!",
  },
  {
    name: "Aisha Bello",
    title: "CEO, BellTech",
    image: "/profile.webp",
    quote: "Fast delivery, futuristic UI — 10/10 recommend!",
  },
];

const Testimonials = () => {
  return (
    <section className="relative py-20 bg-black text-white overflow-hidden">
      {/* Neon Background Glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute w-60 h-60 bg-pink-500 opacity-30 rounded-full blur-3xl top-0 left-10 animate-pulse" />
        <div className="absolute w-72 h-72 bg-purple-700 opacity-20 rounded-full blur-3xl bottom-10 right-10 animate-pulse" />
      </div>

      {/* Heading with motion */}
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center text-4xl font-bold z-10 relative bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text"
      >
        What Our Clients Say
      </motion.h2>

      <div className="mt-12 px-4 max-w-6xl mx-auto relative z-10">
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
          modules={[Pagination]}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.3 }}
                className="bg-zinc-900 border border-zinc-700 p-6 rounded-2xl shadow-xl hover:scale-105 duration-300 h-full"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-pink-500"
                  />
                  <div>
                    <h3 className="text-lg font-semibold">{testimonial.name}</h3>
                    <p className="text-sm text-gray-400">{testimonial.title}</p>
                  </div>
                </div>

                <p className="text-base text-gray-300 italic mt-4 min-h-[60px]">
                  <Typewriter
                    words={[testimonial.quote]}
                    loop={0}
                    cursor
                    cursorStyle="|"
                    typeSpeed={40}
                    deleteSpeed={20}
                    delaySpeed={2000}
                  />
                </p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
