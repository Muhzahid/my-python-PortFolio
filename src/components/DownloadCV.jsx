import React from "react";

const DownloadCV = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/BinishFatima_CV.pdf"; // File in public folder
    link.download = "BinishFatima_CV.pdf"; // File name when downloaded
    link.click();
  };

  return (
    <div className="flex justify-center mt-10">
    <button
  onClick={handleDownload}
  className="bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-700 hover:to-blue-900 text-white font-semibold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
>
  <i className="bi bi-download text-lg"></i>
  Download CV
</button>
    </div>
  );
};

export default DownloadCV;
