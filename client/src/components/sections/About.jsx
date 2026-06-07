import Container from "../ui/Container";

export default function About() {
  return (
    <section id="about" data-aos="fade-up">
      <Container>
        <div className="flex flex-col items-center text-center max-w-[720px] mx-auto">
          {/* TITLE */}
          <h2 className="text-3xl sm:text-4xl font-bold text-[#22f0c8] mb-6">
            About Me
          </h2>

          {/* CONTENT */}
          <p className="text-gray-400 leading-relaxed">
            Hello! I'm Priti, a Full Stack Developer with strong
            knowledge of MERN Stack, Java, and Data Structures.
            I enjoy building scalable web applications and solving
            real-world problems through technology.
          </p>

          {/* Education cards */}
          <h3>/ Education History</h3>
          <div className="mt-8 space-y-6 w-full">
            <div
              className="
                bg-[#111827]
                border border-[#1f2937]
                rounded-lg
                p-6
                glow
                text-left
              "
            >
               <h3 className="text-lg font-semibold text-[#22f0c8]">
              🎓 B.Tech CSE – Desh Bhagat University (2021–2025)
              </h3>
               <p className="text-gray-300">B.Tech in Computer Science Engineering</p>
              <p className="text-gray-400 text-sm">Aug 2021 – Present</p>
              <p className="text-gray-400 text-sm">CGPA: 8.0/10</p>
            </div>

            <div
              className="
                bg-[#111827]
                border border-[#1f2937]
                rounded-lg
                p-6
                glow
                text-left
              "
            >
               <h3 className="text-lg font-semibold text-[#22f0c8]">
              🎓 Class 12 – CBSE
              </h3>
               <p className="text-gray-300">Class 12th</p>
              <p className="text-gray-400 text-sm">Apr 2020 – May 2021</p>
              <p className="text-gray-400 text-sm">Percentage: 95%</p>
            </div>

            <div
              className="
                bg-[#111827]
                border border-[#1f2937]
                rounded-lg
                p-6
                glow
                text-left
              "
            >
              <h3 className="text-lg font-semibold text-[#22f0c8]">
              🎓 Class 10 – CBSE
              </h3>
               <p className="text-gray-300">Class 10th</p>
              <p className="text-gray-400 text-sm">Apr 2018 – May 2019</p>
              <p className="text-gray-400 text-sm">Percentage: 93%</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
