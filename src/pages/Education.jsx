import React from "react";

export default function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-16"
    >
      {/* Section Heading */}
      <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-12">
        Education
      </h2>

      {/* Timeline Container */}
      <div className="max-w-4xl w-full">
        <ul className="border-l-2 border-blue-900 ml-4 space-y-8">
          {/* Education Item 1 */}
          <li className="relative pl-6">
            <span className="absolute -left-3 top-1 w-6 h-6 bg-blue-900 rounded-full shadow-md"></span>

            <p className="text-gray-800 font-semibold text-lg">
              BS (Hons) Chemistry
            </p>

            <p className="text-gray-600 text-sm">
              GC University Faisalabad | 2019 – 2023
            </p>

            <p className="text-gray-700 mt-1 leading-relaxed">
              Studied organic, inorganic, analytical, and physical chemistry with hands-on
              laboratory experience. Completed research projects, performed experiments, and
              developed strong analytical, reporting, and problem-solving skills.
            </p>
          </li>


          {/* Education Item 2 */}
          <li className="relative pl-6">
            <span className="absolute -left-3 top-0 w-6 h-6 bg-blue-900 rounded-full shadow"></span>

            <p className="text-gray-800 font-semibold text-lg">
              Pre-Medical
            </p>

            <p className="text-gray-600 text-sm">
              Punjab College Faisalabad | 2015 – 2017
            </p>

            <p className="text-gray-700 mt-1 leading-relaxed">
              Focused on Biology, Chemistry, and Physics with strong emphasis on scientific concepts,
              lab work, and analytical thinking. Developed a solid foundation in problem-solving and
              research-oriented study techniques.
            </p>
          </li>


          {/* Education Item 3 - Certification */}
          <li className="relative pl-6">
            <span className="absolute -left-3 top-0 w-6 h-6 bg-blue-900 rounded-full shadow"></span>
            <p className="text-gray-800 font-semibold text-lg">
              Python & Django Certification
            </p>
            <p className="text-gray-600 text-sm">Coursera / Udemy | 2025</p>
            <p className="text-gray-700 mt-1">
              Completed a professional course on Python programming and Django framework,
              building real-world projects and REST APIs.
            </p>
          </li>

        </ul>
      </div>
    </section>
  );
}
