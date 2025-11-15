import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";

function Home() {
  return (
    <motion.section
      className="flex flex-col items-center text-center gap-6 mt-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      {/* Profile Image Animation */}
      <motion.img
        src="/images/portfolio.JPG"
        alt="Profile Photo"
        className="w-40 h-40 rounded-full object-cover border-4 border-blue-600 shadow-lg"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      />

      {/* Name heading */}
      <motion.h1
        className="text-3xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Hi, I’m Shankar 👋
      </motion.h1>

      {/* Typing / Running letters animation */}
      <motion.div
        className="text-lg text-gray-600 dark:text-gray-300 max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Typewriter
          options={{
            strings: [
              "A React developer passionate about building modern, responsive web apps.",
              "I love creating smooth, beautiful UI experiences.",
              "Turning ideas into pixel-perfect web apps.",
            ],
            autoStart: true,
            loop: true,
            delay: 50,    // typing speed
            deleteSpeed: 30,
          }}
        />
      </motion.div>

      {/* Button Animation */}
      <motion.a
        href="/projects"
        className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium shadow-md
                   hover:bg-blue-700 hover:shadow-xl transition-all"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        View My Projects
      </motion.a>
    </motion.section>
  );
}

export default Home;
