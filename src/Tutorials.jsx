import React from 'react'
import './index.css'

const Tutorials = () => {

  const videos = [
    {
      title: "React Javascript Tutorials",
      url: "https://www.youtube.com/embed/3LRZRSIh_KE"
    },
    {
      title: "Complete Python Beginners Tutorial",
      url: "https://www.youtube.com/embed/UrsmFxEIp5k"
    },
    {
      title: "Complete C Course Tutorial",
      url: "https://www.youtube.com/embed/irqbmMNs2Bo"
    },
    {
      title: "Complete C++ Course Easily",
      url: "https://www.youtube.com/embed/e7sAf4SbS_g"
    },
    {
      title: "Complete Java Tutorial for Beginners",
      url: "https://www.youtube.com/embed/xk4_1vDrzzo"
    },
    {
      title: "Advanced Javascript Tutorial",
      url: "https://www.youtube.com/embed/YwsOCN8woA8"
    },
    {
      title: "Full HTML Course",
      url: "https://www.youtube.com/embed/HcOc7P5BMi4"
    },
    {
      title: "Full CSS Course",
      url: "https://www.youtube.com/embed/ESnrn1kAD4E"
    },
    {
      title: "Complete Redux Course",
      url: "https://www.youtube.com/embed/eILUmCJhl64"
    },
    {
      title: "Full PHP Course",
      url: "https://www.youtube.com/embed/zZ6vybT1HQs"
    },
    {
      title: "Artificial Intelligence Course",
      url: "https://www.youtube.com/embed/mBnqrlLnCCY"
    },
    {
    title: "Node JS Complete Course",
    url:"https://www.youtube.com/embed/AZzV3wZCvI4?si=vKhhWyf2q4Y47WYV"
  },
  ]

  return (
   <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#020617] to-black text-white px-6 py-10">

  {/* Heading */}
  <h1 className="text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent tracking-wide">
    🎬 Programming Tutorials
  </h1>

  <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

    {videos.map((video, index) => (
      <div
        key={index}
        className="relative rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-[0_0_40px_rgba(0,255,255,0.2)] transition duration-500 group"
      >

        {/* Glowing Border Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-10 blur-2xl group-hover:opacity-30 transition"></div>

        {/* Video */}
        <div className="overflow-hidden">
          <iframe
            src={video.url}
            title={video.title}
            className="w-full h-52 group-hover:scale-110 transition duration-500"
            allowFullScreen
          ></iframe>
        </div>

        {/* Content */}
        <div className="p-4 relative z-10">

          <h3 className="text-lg font-semibold mb-3 group-hover:text-cyan-400 transition">
            {video.title}
          </h3>

          <button
            onClick={() => window.open(video.url, "_blank")}
            className="w-full py-2 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 hover:shadow-[0_0_20px_cyan] transition duration-300"
          >
            Watch Now ▶
          </button>

        </div>

      </div>
    ))}

  </div>
</div>
)
}

export default Tutorials;