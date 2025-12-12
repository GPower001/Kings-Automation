import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="
            fixed top-0 left-0 w-full z-50 
            bg-[#0b0b0f]/80 backdrop-blur-xl 
            border-b border-white/5
        ">
            <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer">
                    <img src="/logo.png" alt="Logo" className="w-10 h-10" />
                    <span className="text-xl font-semibold tracking-wide text-white">
                        Kings Automation
                    </span>
                </div>

                {/* NAVIGATION */}
                <ul className="
                    hidden md:flex items-center gap-14 
                    text-xs font-semibold tracking-wide text-gray-300
                ">
                    <li><Link to="/" className="hover:text-white transition">HOME</Link></li>
                    <li><Link to="/services" className="hover:text-white transition">SERVICES</Link></li>
                    <li><Link to="/process" className="hover:text-white transition">CAREER LAUNCHPAD</Link></li>
                    <li><Link to="/projects" className="hover:text-white transition">PROJECTS</Link></li>
                </ul>

                {/* BOOK A CALL button — gradient border exactly like screenshot */}
                <Link
                    to="/book"
                    className="
                        hidden md:flex items-center justify-center
                        px-[22px] py-2 rounded-xl
                        font-semibold text-sm tracking-wide text-white
                        relative overflow-hidden
                        transition
                        hover:opacity-90
                        border border-transparent
                    "
                    style={{
                        background:
                            "linear-gradient(#0b0b0f, #0b0b0f) padding-box, linear-gradient(90deg, #a26ff2, #5de1f8) border-box",
                        borderRadius: "12px",
                        border: "2px solid transparent"
                    }}
                >
                    BOOK A CALL
                </Link>

            </nav>
        </header>
    );
}
