import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Social() {
  return (
    <>
      <a
        href="https://github.com/yourgithub"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 hover:text-[#22f0c8] transition"
      >
        <FaGithub /> GitHub
      </a>
      <a
        href="https://linkedin.com/in/yourlinkedin"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 hover:text-[#22f0c8] transition"
      >
        <FaLinkedin /> LinkedIn
      </a>
    </>
  );
}
