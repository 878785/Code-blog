import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white px-6 md:px-20 py-12">

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center text-cyan-400">
        About Me & My Project
      </h1>

      {/* About Me Section */}
      <div className="bg-[#0a192f] p-8 rounded-2xl shadow-xl mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-blue-400">
          👨‍💻 Who Am I?
        </h2>
        <p className="text-gray-300 leading-7 mb-4">
          Hello! My name is <span className="text-white font-semibold">Sumit Mishra</span>, 
          and I am currently pursuing my Bachelor of Computer Applications (BCA). 
          I am a passionate and dedicated web developer who loves building modern, 
          interactive, and user-friendly web applications.
        </p>

        <p className="text-gray-300 leading-7 mb-4">
          I have strong knowledge of technologies like HTML, CSS, JavaScript, React, 
          and also programming languages like C and C++. Along with frontend development, 
          I am also exploring backend technologies and API integrations to become a 
          full-stack developer.
        </p>

        <p className="text-gray-300 leading-7">
          My goal is to create high-quality, professional-level websites that not only 
          look attractive but also solve real-world problems efficiently.
        </p>
      </div>

      {/* Skills Section */}
      <div className="bg-[#0a192f] p-8 rounded-2xl shadow-xl mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-blue-400">
          🚀 My Skills
        </h2>

        <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-300">
          <li>✔ HTML5 & CSS3</li>
          <li>✔ JavaScript (ES6+)</li>
          <li>✔ React.js</li>
          <li>✔ Tailwind CSS</li>
          <li>✔ C / C++</li>
          <li>✔ API Integration</li>
          <li>✔ Responsive Design</li>
          <li>✔ UI/UX Designing</li>
          <li>✔ Basic Backend (Learning)</li>
        </ul>
      </div>

      {/* Project Section */}
      <div className="bg-[#0a192f] p-8 rounded-2xl shadow-xl mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-blue-400">
          📌 About This Project
        </h2>

        <p className="text-gray-300 leading-7 mb-4">
          This project is created as part of my learning journey and to showcase my 
          development skills. The main goal of this website is to provide useful 
          tutorials, notes, and resources in a clean and interactive interface.
        </p>

        <p className="text-gray-300 leading-7 mb-4">
          I designed this project using modern technologies like React.js and Tailwind CSS 
          to ensure smooth performance, responsive design, and a visually appealing user experience.
        </p>

        <p className="text-gray-300 leading-7">
          This platform is built not just for practice, but also to help users easily 
          access learning materials, tutorials, and useful content in one place. 
          In the future, I plan to add more advanced features like authentication, 
          user profiles, AI-based tools, and real-time data integration.
        </p>
      </div>

      {/* Why This Project */}
      <div className="bg-[#0a192f] p-8 rounded-2xl shadow-xl mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-blue-400">
          💡 Why I Built This Project?
        </h2>

        <p className="text-gray-300 leading-7 mb-4">
          I created this project to improve my practical knowledge and gain hands-on 
          experience in real-world web development. Instead of just learning theory, 
          I believe in building projects to truly understand concepts.
        </p>

        <p className="text-gray-300 leading-7 mb-4">
          This project also helps me strengthen my skills in frontend development, 
          routing, UI design, and overall application structure.
        </p>

        <p className="text-gray-300 leading-7">
          Additionally, this platform reflects my creativity and problem-solving 
          abilities, which are essential for becoming a successful developer.
        </p>
      </div>

      {/* Future Goals */}
      <div className="bg-[#0a192f] p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-semibold mb-4 text-blue-400">
          🔮 Future Plans
        </h2>

        <p className="text-gray-300 leading-7 mb-4">
          In the future, I plan to upgrade this project with advanced features like:
        </p>

        <ul className="list-disc pl-6 text-gray-300 space-y-2">
          <li>User Authentication (Login/Signup system)</li>
          <li>Database integration</li>
          <li>AI-based content recommendations</li>
          <li>Dark/Light mode toggle</li>
          <li>Real-time updates using APIs</li>
        </ul>
      </div>

    </div>
  );
};

export default About;