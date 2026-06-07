import Container from "../ui/Container";

export default function Projects() {
  return (
    <section id="projects" data-aos="fade-up">

      <Container>

        <h2 className="text-3xl sm:text-4xl font-bold text-[#22f0c8] mb-16">
          Projects
        </h2>


        <div className="space-y-24">


          {/* PROJECT 1 */}

          <div className="grid md:grid-cols-2 gap-10 items-center">

            {/* image */}

            <div className="bg-[#111827] border border-[#1f2937] rounded-lg p-6 glow">

              <div className="h-[220px] bg-black rounded flex items-center justify-center">
                Image
              </div>

            </div>


            {/* text */}

            <div>

              <p className="text-[#22f0c8] text-sm">
                Featured Project
              </p>

              <h3 className="text-2xl font-bold mt-2">
                InvestBridge Platform
              </h3>


              <div
                className="
                bg-[#111827]
                border border-[#1f2937]
                p-6
                rounded-lg
                mt-4
                glow
                "
              >
                MERN stack platform connecting startups and investors
                with authentication, dashboard, and real-time features.
              </div>


              {/* tech */}

              <p className="mt-4 text-gray-400 text-sm">
                React • Node • MongoDB • Tailwind
              </p>

            </div>

          </div>



          {/* PROJECT 2 (reverse) */}

          <div className="grid md:grid-cols-2 gap-10 items-center">

            {/* text */}

            <div className="md:order-1 order-2">

              <p className="text-[#22f0c8] text-sm">
                Featured Project
              </p>

              <h3 className="text-2xl font-bold mt-2">
                Movie Recommendation AI
              </h3>


              <div
                className="
                bg-[#111827]
                border border-[#1f2937]
                p-6
                rounded-lg
                mt-4
                glow
                "
              >
                AI-based movie recommendation system built using
                Python, ML, and web interface.
              </div>


              <p className="mt-4 text-gray-400 text-sm">
                Python • ML • Flask • JS
              </p>

            </div>


            {/* image */}

            <div className="md:order-2 order-1 bg-[#111827] border border-[#1f2937] rounded-lg p-6 glow">

              <div className="h-[220px] bg-black rounded flex items-center justify-center">
                Image
              </div>

            </div>

          </div>



        </div>

      </Container>

    </section>
  );
}