import { useEffect, useRef } from "react";
import Typed from "typed.js";
import Container from "../ui/Container";

export default function Hero() {
  const typedEl = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedEl.current, {
      strings: [
        "I solve real-world problems.",
        "I build scalable web apps.",
        "I craft impactful solutions."
      ],
      typeSpeed: 50,
      backSpeed: 25,
      backDelay: 2000,
      loop: true,
      showCursor: true, // blinking cursor effect
      cursorChar: "|"   // customize cursor symbol
    });

    return () => typed.destroy();
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center text-center relative">
      <Container>
        <div className="max-w-[720px] mx-auto text-center">
          <p className="text-[#22f0c8] mb-5 text-sm sm:text-base">
            Hi, my name is
          </p>

          <h1 className="text-5xl sm:text-7xl font-bold text-[#e5e7eb] leading-tight">
            Priti Singh
          </h1>

          {/* Animated pink line */}
          <h2 className="text-1xl sm:text-5xl font-bold text-pink-500 leading-tight">
            <span ref={typedEl}></span>
          </h2>

          <p className="mt-6 text-gray-400 text-sm sm:text-base leading-relaxed">
            Innovative Full Stack Developer passionate about building
            scalable and impactful web applications using MERN Stack
            and Java.
          </p>
        </div>
      </Container>

      {/* scroll arrow */}
      <div
        className="
          absolute bottom-8 left-1/2 -translate-x-1/2
          arrow text-xl text-gray-400
        "
      >
        ↓
      </div>
    </section>
  );
}
