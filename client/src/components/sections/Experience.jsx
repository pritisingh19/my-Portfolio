import Container from "../ui/Container";

export default function Experience() {
  return (
    <section id="experience" data-aos="fade-up">

      <Container>

        <h2 className="text-3xl sm:text-4xl font-bold text-[#22f0c8] mb-16">
          Experience
        </h2>


        <div className="relative border-l border-[#1f2937] ml-4">


          {/* ITEM 1 */}

          <div className="mb-12 ml-6">

            {/* dot */}

            <div className="absolute w-3 h-3 bg-[#22f0c8] rounded-full -left-[7px] mt-2"></div>


            <div
              className="
              bg-[#111827]
              border border-[#1f2937]
              rounded-lg
              p-6
              glow
              "
            >

              <h3 className="text-xl font-bold">
                Full Stack Project
              </h3>

              <p className="text-sm text-gray-400 mt-1">
                2024
              </p>

              <p className="text-gray-400 mt-3">
                Built InvestBridge platform using MERN stack
                with authentication, dashboard and APIs.
              </p>

            </div>

          </div>



          {/* ITEM 2 */}

          <div className="mb-12 ml-6">

            <div className="absolute w-3 h-3 bg-[#22f0c8] rounded-full -left-[7px] mt-2"></div>


            <div
              className="
              bg-[#111827]
              border border-[#1f2937]
              rounded-lg
              p-6
              glow
              "
            >

              <h3 className="text-xl font-bold">
                Hackathon Winner
              </h3>

              <p className="text-sm text-gray-400 mt-1">
                2023
              </p>

              <p className="text-gray-400 mt-3">
                Won first prize for AI movie recommendation system.
              </p>

            </div>

          </div>



          {/* ITEM 3 */}

          <div className="mb-12 ml-6">

            <div className="absolute w-3 h-3 bg-[#22f0c8] rounded-full -left-[7px] mt-2"></div>


            <div
              className="
              bg-[#111827]
              border border-[#1f2937]
              rounded-lg
              p-6
              glow
              "
            >

              <h3 className="text-xl font-bold">
                MERN Stack Certification
              </h3>

              <p className="text-sm text-gray-400 mt-1">
                2024
              </p>

              <p className="text-gray-400 mt-3">
                Completed full stack training including React,
                Node, MongoDB and REST APIs.
              </p>

            </div>

          </div>


        </div>

      </Container>

    </section>
  );
}