import { FaBars } from "react-icons/fa";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold tracking-wide text-cyan-400"
        >
          Renuka<span className="text-white">.</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-8 text-gray-300 md:flex">
          <li><a href="#about" className="transition hover:text-cyan-400">About</a></li>
          <li><a href="#skills" className="transition hover:text-cyan-400">Skills</a></li>
          <li><a href="#experience" className="transition hover:text-cyan-400">Experience</a></li>
          <li><a href="#projects" className="transition hover:text-cyan-400">Projects</a></li>
          <li><a href="#contact" className="transition hover:text-cyan-400">Contact</a></li>
          <li><a href="#education" className="transition hover:text-cyan-400">Education</a></li>

        </ul>

        {/* Resume Button */}
        <a
          href="#contact"
          className="hidden rounded-full bg-cyan-500 px-5 py-2 font-medium text-white transition hover:bg-cyan-600 md:block"
        >
          Resume
        </a>

        {/* Mobile Icon */}
        <button className="text-xl text-white md:hidden">
          <FaBars />
        </button>
      </nav>
    </header>
  );
}

export default Navbar;