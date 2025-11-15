import React from "react";
import { LuPhone, LuMail } from "react-icons/lu";
import { IoLocationOutline } from "react-icons/io5";
import profileImage from "../assets/a.png";
import DownloadCV from "../components/DownloadCV";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-16"
    >
      {/* Section Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-0 tracking-wide">
        About Me
      </h2>

      {/* CV Download Button */}
      <div className="mb-10">
        <DownloadCV />
      </div>

      {/* Main Container */}
      <div className="flex flex-col md:flex-row items-center justify-center max-w-7xl gap-12 w-full h-full">
        {/* Profile Image Section */}
        <div className="w-full md:w-1/2 h-[400px] md:h-[600px] relative overflow-hidden shadow-2xl">
          <img
            src={profileImage}
            alt="Profile"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* About Content */}
        <div className="flex-1 space-y-6 text-center md:text-left sm:px-6 md:px-8">
          <p className="text-gray-800 text-lg leading-relaxed">
            Hi! I am a <span className="font-semibold text-blue-900">Python Developer</span> with{" "}
            <span className="font-semibold text-blue-900">4 months of hands-on experience</span>{" "}
            building backend features, working with REST APIs, and writing clean, maintainable code.
            I’m passionate about learning new technologies and improving my development skills.
          </p>

          <p className="text-gray-800 text-lg leading-relaxed">
            During my learning and practical project work, I have worked with{" "}
            <span className="font-semibold text-blue-900">Python, Django, Flask, SQL, and API development</span>.
            I also understand version control with Git, debugging techniques, and basic deployment workflows.
            My focus is on writing readable code and gaining deeper expertise in backend engineering.
          </p>

          <p className="text-gray-800 text-lg leading-relaxed">
            Outside development, I keep exploring advanced Python concepts, databases,
            and cloud technologies while staying up-to-date with modern backend practices.
            My goal is to grow as a backend engineer and contribute to meaningful software projects.
          </p>


          {/* Skills Section */}
          <div className="space-y-4">
            {/* Phone */}
            <div className="flex items-center gap-3">
              <LuPhone className="text-blue-900 text-2xl" />
              <p className="text-gray-800 font-medium">+92 325 7590404</p>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3">
              <LuMail className="text-blue-900 text-2xl" />
              <p className="text-gray-800 font-medium">binimalik44@gmail.com</p>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3">
              <IoLocationOutline className="text-blue-900 text-2xl" />
              <p className="text-gray-800 font-medium">Faisalabad,Punjab Pakistan</p>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
