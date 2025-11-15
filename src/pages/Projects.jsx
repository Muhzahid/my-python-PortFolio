import React from "react";
import skinCancerImg from "../assets/E-commerce.png";
import checkInnImg from "../assets/weather.png";
import dryCleanerImg from "../assets/bisknot.png";

export default function Projects() {
  const projectList = [
    {
      title: "E-commerce",
      image: skinCancerImg,
      description:
        "A simple and user-friendly e-commerce website built using Python for backend logic and HTML for the frontend interface."
    },
    {
      title: "Weather-app",
      image: checkInnImg,
      description:
        "A lightweight weather application built using Python for backend processing and HTML for the user interface."
    },
    {
      title: "BizKnot",
      image: dryCleanerImg,
      description:
        "BizKnot is a Python and HTML-based logistics tool that simplifies order tracking and business operations."
    }
  ];

  return (
    <section
      id="projects"
      className=" flex flex-col items-center justify-center bg-gray-50 text-gray-900 py-12 px-6"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-12">
        My Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
        {projectList.map((project, index) => (
          <div
            key={index}
            className="bg-white border rounded-2xl shadow overflow-hidden"
          >
            {/* Image */}
            <div className="w-full h-auto md:h-auto bg-gray-200 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Bottom Title + Description (Always Visible) */}
            <div className="p-4">
              <h3 className="text-xl font-semibold text-gray-800">
                {project.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
