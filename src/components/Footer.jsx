
import {
    FiMail,
    FiArrowUpRight,
    FiArrowUp,
    FiCode,
} from "react-icons/fi";

import {
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    // Quick navigation links
    const quickLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Services", href: "#services" },
        { name: "Contact", href: "#contact" },
    ];

    // Social media links
    const socialLinks = [
        {
            name: "GitHub",
            href: "https://github.com/yourusername",
            icon: FaGithub,
        },
        {
            name: "LinkedIn",
            href: "https://linkedin.com/in/yourusername",
            icon: FaLinkedin,
        },
        {
            name: "Email",
            href: "mailto:your.email@example.com",
            icon: FiMail,
        },
    ];

    // Scroll to top
    const handleScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="relative w-full overflow-hidden border-t border-border bg-background">

            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">

                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand Section */}
                    <div className="space-y-5">

                        <a
                            href="#home"
                            className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-foreground"
                        >
                            Anas
                            <span className="text-primary">.</span>

                            <FiCode
                                size={20}
                                className="text-primary"
                            />
                        </a>

                        <p className="max-w-xs text-sm leading-7 text-muted-foreground">
                            I'm a MERN Stack Developer passionate about building
                            modern, responsive, and user-friendly web applications.
                            Turning ideas into meaningful digital experiences.
                        </p>

                        <div className="flex items-center gap-2 text-sm text-muted-foreground">

                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />

                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
                            </span>

                            Open to opportunities

                        </div>

                    </div>

                    {/* Quick Links */}
                    <div>

                        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-foreground">
                            Quick Links
                        </h3>

                        <ul className="space-y-4">

                            {quickLinks.map((link) => (
                                <li key={link.name}>

                                    <a
                                        href={link.href}
                                        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                                    >
                                        {link.name}

                                        <FiArrowUpRight
                                            size={14}
                                            className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                        />
                                    </a>

                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Services */}
                    <div>

                        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-foreground">
                            What I Do
                        </h3>

                        <ul className="space-y-4 text-sm text-muted-foreground">

                            <li>Frontend Development</li>
                            <li>Backend Development</li>
                            <li>Full Stack Development</li>
                            <li>Responsive Web Design</li>
                            <li>REST API Integration</li>

                        </ul>

                    </div>

                    {/* Social Links */}
                    <div>

                        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-foreground">
                            Let's Connect
                        </h3>

                        <p className="mb-5 text-sm leading-7 text-muted-foreground">
                            Have a project in mind or want to collaborate?
                            Feel free to reach out.
                        </p>

                        <div className="flex flex-wrap gap-3">

                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target={
                                            social.name === "Email"
                                                ? undefined
                                                : "_blank"
                                        }
                                        rel={
                                            social.name === "Email"
                                                ? undefined
                                                : "noopener noreferrer"
                                        }
                                        aria-label={social.name}
                                        title={social.name}
                                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                                    >
                                        <Icon size={19} />
                                    </a>
                                );
                            })}

                        </div>

                    </div>

                </div>

                {/* Footer Divider */}
                <div className="my-12 border-t border-border" />

                {/* Bottom Footer */}
                <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

                    <p className="text-center text-sm text-muted-foreground">

                        © {currentYear}{" "}

                        <span className="font-semibold text-foreground">
                            Anas.
                        </span>{" "}

                        All rights reserved.

                    </p>

                    <p className="text-sm text-muted-foreground">

                        Designed & Built with{" "}

                        <span className="font-medium text-primary">
                            React
                        </span>

                        {" "}and{" "}

                        <span className="font-medium text-primary">
                            Tailwind CSS
                        </span>

                    </p>

                    {/* Back To Top */}
                    <button
                        type="button"
                        onClick={handleScrollToTop}
                        aria-label="Back to top"
                        title="Back to top"
                        className="group flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                        <FiArrowUp
                            size={19}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5"
                        />
                    </button>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
