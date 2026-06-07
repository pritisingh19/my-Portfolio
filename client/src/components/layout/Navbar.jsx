import { useState } from "react";
import Container from "../ui/Container";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <Container>
        <nav
          className="
          mt-6 flex items-center justify-between
          bg-[#111827]/70 backdrop-blur-md
          border border-[#1f2937]
          rounded-xl px-6 py-4
          shadow-[0_0_12px_rgba(0,255,200,0.15)]
          "
        >
          {/* Logo */}
          <h1 className="text-[#22f0c8] font-bold text-lg tracking-wide">
            {"<Preeti />"}
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex flex-grow justify-center items-center gap-8 text-sm text-gray-300">
            <a href="#about" className="hover:text-[#22f0c8] transition">About</a>
            <a href="#skills" className="hover:text-[#22f0c8] transition">Skills</a>
            <a href="#projects" className="hover:text-[#22f0c8] transition">Projects</a>
            <a href="#experience" className="hover:text-[#22f0c8] transition">Experience</a>
            <a href="#contact" className="hover:text-[#22f0c8] transition">Contact</a>

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="
              border border-[#22f0c8]
              px-4 py-1 rounded
              text-[#22f0c8] font-semibold
              hover:bg-[#22f0c8] hover:text-black
              hover:shadow-[0_0_15px_#22f0c8]
              transition
              "
            >
              RESUME
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-[#22f0c8] focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </nav>

        {/* Mobile Menu (always rendered, animated) */}
        <div
          className={`
            md:hidden bg-[#111827]/90 backdrop-blur-md rounded-xl text-gray-300 text-center
            transition-all duration-500 ease-in-out overflow-hidden
            ${isOpen ? "opacity-100 max-h-96 p-4 mt-4 translate-y-0" : "opacity-0 max-h-0 p-0 -translate-y-4"}
          `}
        >
          <a href="#about" className="block py-2 hover:text-[#22f0c8]">About</a>
          <a href="#skills" className="block py-2 hover:text-[#22f0c8]">Skills</a>
          <a href="#projects" className="block py-2 hover:text-[#22f0c8]">Projects</a>
          <a href="#experience" className="block py-2 hover:text-[#22f0c8]">Experience</a>
          <a href="#contact" className="block py-2 hover:text-[#22f0c8]">Contact</a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="
              block mt-2 border border-[#22f0c8]
              px-4 py-2 rounded text-[#22f0c8] font-semibold
              hover:bg-[#22f0c8] hover:text-black
              hover:shadow-[0_0_15px_#22f0c8]
              transition
            "
          >
            RESUME
          </a>
        </div>
      </Container>
    </header>
  );
}
