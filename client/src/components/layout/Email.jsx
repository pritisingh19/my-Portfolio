import { MdEmail } from "react-icons/md";

export default function Email() {
  return (
    <a
      href="mailto:preetisinghps019@gmail.com"
      className="flex items-center gap-2 hover:text-[#22f0c8] transition"
    >
      <MdEmail /> Email
    </a>
  );
}
