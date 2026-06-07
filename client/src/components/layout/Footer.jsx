import Social from "./Social";
import Email from "./Email";

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-center py-10 text-gray-400">
      <p className="text-lg">Designed & Built with ❤️ by Priti Singh</p>
      <p className="text-sm mt-2">© 2026 Priti Singh. All rights reserved.</p>

      <div className="flex justify-center gap-6 mt-6">
        <Social />
        <Email />
      </div>
    </footer>
  );
}
