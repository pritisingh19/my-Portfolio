import Container from "../ui/Container";
import { FaJava, FaReact, FaNodeJs, FaGithub, FaCloud } from "react-icons/fa";
import { 
  SiCplusplus, 
  SiJavascript, 
  SiMongodb, 
  SiPostman, 
  SiFirebase, 
  SiSpringboot, 
  SiExpress, 
  SiHtml5 
} from "react-icons/si";
import { FaCss3 } from "react-icons/fa"; // ✅ use FaCss3 instead of SiCss3

export default function Skills() {
  const skills = {
    Languages: [
      { name: "C/C++", icon: <SiCplusplus /> },
      { name: "Java", icon: <FaJava /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "SQL" }, // no icon available
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <FaCss3 /> }, // ✅ fixed
    ],
    "Frameworks & Libraries": [
      { name: "React JS", icon: <FaReact /> },
      { name: "Node JS", icon: <FaNodeJs /> },
      { name: "Express JS", icon: <SiExpress /> },
      { name: "Spring Boot", icon: <SiSpringboot /> },
      { name: "React Native", icon: <FaReact /> },
    ],
    "Tools & Platforms": [
      { name: "Git & GitHub", icon: <FaGithub /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "n8n" }, // custom logo if you want
      { name: "Postman", icon: <SiPostman /> },
      { name: "Google Cloud", icon: <FaCloud /> },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
    "Core Competencies": [
      { name: "Presentations" },
      { name: "Oratory" },
      { name: "Team Leadership" },
      { name: "Event Hosting" },
      { name: "Agile Methodologies" },
      { name: "Problem Solving" },
    ],
  };

  return (
    <section id="skills">
      <Container>
        <h2 className="text-4xl text-accent mb-10">Technologies I Work With</h2>

        {/* Responsive grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {Object.entries(skills).map(([category, items], i) => (
            <div key={i}>
              <h3 className="text-2xl font-semibold mb-4 text-accent">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {items.map((s, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-2 px-4 py-2 border border-border rounded bg-card hover:shadow-[0_0_15px_#22f0c8]"
                  >
                    {s.icon && <span className="text-xl text-accent">{s.icon}</span>}
                    <span>{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
