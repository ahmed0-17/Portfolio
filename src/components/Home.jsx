import React from "react";
import themeContext from "../context/theme_context";
import profile from "../assets/images/profile.png";
import profile_black from "../assets/images/profile_black.png";
import { Link } from "react-router-dom";
import {
  FaCode,
  FaDownload,
  FaEnvelope,
} from "react-icons/fa";

function Home() {
  const { theme } = React.useContext(themeContext);

  return (
    <section
      className={`min-h-screen flex items-center py-16 xl:py-0 ${theme === "dark" ? "text-white" : "text-black"
        }`}
    >
      <div
        className="
          w-full
          max-w-7xl
          2xl:max-w-[1600px]
          3xl:max-w-[1800px]
          mx-auto
          px-6
          sm:px-8
          lg:px-12
          2xl:px-16
          flex
          flex-col-reverse
          xl:flex-row
          items-center
          justify-between
          gap-12
          xl:gap-8
          2xl:gap-16
        "
      >
        {/* Left Content */}
        <div
          className="
            w-full
            xl:w-1/2
            2xl:w-[52%]
            text-center
            xl:text-left
          "
        >
          <h2 className="body-font text-lg sm:text-xl md:text-2xl">
            Hi, I am
          </h2>
          <h1
            className={`
    heading-font
    mt-2
    font-extrabold
    tracking-tight
    leading-tight
    text-4xl
    sm:text-5xl
    md:text-6xl
    lg:text-7xl
    2xl:text-8xl
    ${theme === "dark" ? "text-white" : "text-gray-900"}
  `}
          >
            Ahmed <br className="sm:hidden" />
            <span
              className={`
      bg-clip-text
      text-transparent
      animate-text-shimmer
      ${theme === "dark"
                  ? "bg-linear-to-r from-blue-400 via-cyan-200 to-blue-400"
                  : "bg-linear-to-r from-blue-600 via-sky-400 to-blue-600"
                }
    `}
            >
              Ali Malik
            </span>
          </h1>

          <h3
            className={`
    body-font
    flex
    flex-wrap
    justify-center
    xl:justify-start
    items-center
    gap-2
    text-base
    sm:text-lg
    md:text-xl
    lg:text-2xl
    2xl:text-3xl
    leading-relaxed
    mt-4
    ${theme === "dark" ? "text-gray-300" : "text-gray-600"}
  `}
          >
            <span>Python Backend &amp;</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              AI Software Engineer
            </span>
            <span className="text-gray-400">|</span>
            <span>FastAPI • PostgreSQL • React.js</span>
            <FaCode className="text-xl 2xl:text-2xl text-blue-600 dark:text-blue-400" />
          </h3>

          {/* Google-Style Classic Buttons */}
          <div
            className="
    mt-8
    flex
    flex-col
    sm:flex-row
    justify-center
    xl:justify-start
    gap-3.5
  "
          >
            <a
              href="/CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="
      body-font
      group
      inline-flex
      justify-center
      items-center
      gap-2.5
      rounded-full
      bg-blue-600
      px-7
      py-3
      2xl:px-9
      2xl:py-3.5
      text-sm
      sm:text-base
      font-medium
      text-white
      shadow-sm
      transition-all
      duration-200
      hover:bg-blue-700
      hover:shadow-md
      active:scale-[0.98]
    "
            >
              <FaDownload className="text-sm group-hover:translate-y-0.5 transition-transform" />
              Download CV
            </a>

            <Link
              to="/contact"
              className={`
      body-font
      inline-flex
      justify-center
      items-center
      gap-2.5
      rounded-full
      border
      px-7
      py-3
      2xl:px-9
      2xl:py-3.5
      text-sm
      sm:text-base
      font-medium
      transition-all
      duration-200
      active:scale-[0.98]
      ${theme === "dark"
                  ? "border-gray-700 bg-white/5 text-blue-400 hover:bg-white/10 hover:border-gray-600"
                  : "border-gray-300 bg-white text-blue-600 hover:bg-blue-50/70 hover:border-blue-300"
                }
    `}
            >
              <FaEnvelope className="text-sm" />
              Contact Me
            </Link>
          </div>
        </div>
        {/* Right Image */}
        <div
          className="
    hidden
    xl:flex
    xl:w-[55%]
    2xl:w-[55%]
    justify-center
    items-end
    w-full
  "
        >
          <img
            src={theme === "light" ? profile_black : profile}
            alt="Ahmed Ali Malik"
            className="
      w-full
      max-w-[750px]
      2xl:max-w-[900px]
      3xl:max-w-[1000px]
      max-h-[100vh]
      object-contain
      object-bottom
    "
          />
        </div>

      </div>
    </section>
  );
}

export default Home;
