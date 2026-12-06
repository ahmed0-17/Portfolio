import React from "react";
import themeContext from "../context/theme_context";
import { LuExternalLink, LuGithub } from "react-icons/lu";

function ProjectCard({ project }) {
  const { theme } = React.useContext(themeContext);

  const hasLiveLink = Boolean(project.live && project.live.trim() !== "");
  const hasGithubLink = Boolean(project.github && project.github.trim() !== "");
  const liveLabel =
    project.status === "Backend API" ? "API Docs" : "Live Demo";

  return (
    <div
      className={`${
        theme === "dark"
          ? "bg-gray-900 border border-gray-700 text-white"
          : "bg-white border border-gray-200 text-gray-900"
      } rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between`}
    >
      <div>
        {/* Compact Project Image */}
        <div className="relative overflow-hidden group">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Status Pill on Top-Right of Image */}
          <span
            className={`body-font absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-medium shadow ${
              project.status === "Live"
                ? "bg-emerald-100 text-emerald-700"
                : project.status === "Backend API"
                ? "bg-blue-100 text-blue-700"
                : "bg-purple-100 text-purple-700"
            }`}
          >
            {project.status === "Live"
              ? "🟢 Live"
              : project.status === "Backend API"
              ? "⚡ Backend API"
              : `🐍 ${project.status}`}
          </span>

          {/* Hover Overlay */}
          {(hasLiveLink || hasGithubLink) && (
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
              {hasLiveLink && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  <LuExternalLink size={15} />
                  {project.status === "Backend API" ? "API Docs" : "Live"}
                </a>
              )}

              {hasGithubLink && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-white text-white hover:bg-white hover:text-black transition"
                >
                  <LuGithub size={15} />
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>

        {/* Compact Content */}
        <div className="p-4 pb-0">
          <h3 className="text-lg sm:text-xl heading-font tracking-tight line-clamp-1">
            {project.title}
          </h3>

          <p
            className={`mt-2 body-font text-sm leading-relaxed line-clamp-3 ${
              theme === "dark" ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {project.description}
          </p>

          {/* Compact Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.tech.map((item) => (
              <span
                key={item}
                className={`body-font px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                  theme === "dark"
                    ? "bg-blue-900/30 text-blue-300 border-blue-700"
                    : "bg-blue-50 text-blue-600 border-blue-200"
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Compact Footer Buttons */}
      {(hasLiveLink || hasGithubLink) && (
        <div className="flex gap-2.5 p-4 pt-4">
          {hasLiveLink && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="body-font flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              <LuExternalLink size={16} />
              {liveLabel}
            </a>
          )}

          {hasGithubLink && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className={`body-font flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm rounded-xl border transition ${
                theme === "dark"
                  ? "border-gray-600 hover:bg-gray-800"
                  : "border-gray-300 hover:bg-gray-100"
              }`}
            >
              <LuGithub size={16} />
              GitHub
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default ProjectCard;
