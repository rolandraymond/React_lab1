function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">Roland Remon</h1>
      <p className="text-lg md:text-2xl mb-6">Frontend Developer</p>
      <a
        href="#contact"
        className="px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 transition"
      >
        Contact Me
      </a>
    </section>
  );
}


function AboutME(){
  return(
    <section className="w-full py-16 px-4 md:px-16 bg-slate-800 flex flex-col text-white items-center justify-center">

     <h2 className="text-3xl font-bold mb-4">About Me</h2>
      <p className="max-w-3xl text-center mb-6">
        I am a passionate Frontend Developer with experience in building responsive and user-friendly web applications.
         I specialize in React, TypeScript, and modern CSS frameworks. I love creating beautiful and functional interfaces that provide great user experiences.
        </p>

      <a
      href="src/assets/Roland_FullStack_CV.pdf"  download="Roland_Resume.pdf"
      className="inline-block px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 transition">
      Download CV
      </a>

        <div className="flex gap-4 mt-3 text-2xl">
        

        <a
          href="https://x.com/RemonRoland"
          target="_blank"
          rel="noreferrer"
          aria-label="Twitter"
          className="hover:text-sky-400"
        >
          <i className="fab fa-twitter" />
        </a>

        <a
          href="https://www.linkedin.com/in/roland-reymond-416129197"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="hover:text-blue-300"
        >
          <i className="fab fa-linkedin-in" />
        </a>

        <a
          href="https://github.com/rolandraymond"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="hover:text-gray-300"
        >
          <i className="fab fa-github" />
        </a>
      </div>
    </section>


  )
}


export  {HeroSection , AboutME}; ;