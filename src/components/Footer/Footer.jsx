import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import portfolio from "../../data/portfolio";

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-black py-8 text-center text-white">

      <div className="mb-5 flex justify-center gap-6 text-2xl">

        <a href={portfolio.github} target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>

      </div>

      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        className="mb-4 rounded-full bg-cyan-500 p-3 text-black hover:bg-cyan-400"
      >
        <FaArrowUp />
      </button>

      <p className="text-slate-400">
        © {new Date().getFullYear()} Renuka Patil. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;