import { easeOut, motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Cpu,
  Server,
  Bot,
  Code,
  Gamepad2,
  GitPullRequest,
  Building,
  Sparkles,
  Database,
  Keyboard,
  Brain,
  FileText,
  Download,
} from "lucide-react";
import AnimatedText from "./animated-text";
import Link from "next/link";
import AboutMe from "./about-me";
import DiscordPresence from "./discord-presence";
import LastfmPresence from "./lastfm-presence";
import OpenSource from "./open-source";


const projects = [
  {
    title: "EpochDB",
    description: "An intelligent, persistent key-value store built in Rust. Features a multi-tree architecture, atomic TTLs, and a concurrent background thread for data lifecycle management. Published to crates.io",
    tags: ["Rust", "Systems Programming", "Database", "Concurrency", "sled", "Embedded Database"],
    icon: <Database className="w-6 h-6 text-peach" />,
    link: "https://github.com/FabioCanavarro/EpochDB"
  },
  {
    title: "UnitOS",
    description:
      "An operating system kernel built from scratch that runs on x86_64 systems, exploring the fundamentals of system architecture.",
    tags: ["Rust", "x86_64", "OS Kernel", "Assembly"],
    icon: <Cpu className="w-6 h-6 text-mauve" />,
    link: "https://github.com/FabioCanavarro/UnitOS",
  },
  {
    title: "FerrisLog",
    description:
      "A persistent, log-structured key-value store in Rust, and a multi-threaded server-client implementation with a custom network protocol.",
    tags: ["Rust", "Distributed Systems", "Networking", "KVS"],
    icon: <Server className="w-6 h-6 text-blue" />,
    link: "https://github.com/FabioCanavarro/FerrisLog",
  },
  {
    title: "Mochadeck",
    description:
      "A fully custom keyboard designed from hardware to firmware for the Hack Club Keeb event. Includes KiCad schematics, PCB layout, BOMs, 3D .step files, and custom firmware.",
    tags: ["Hardware Design", "PCB Design", "Firmware", "KiCad", "Mechanical Keyboard"],
    icon: <Keyboard className="w-6 h-6 text-yellow" />,
    link: "https://github.com/FabioCanavarro/MochaDeck",
  },
    {
    title: "Iridation",
    description:
      "A custom assembly language created in Rust, designed as a foundational layer for a future programming language.",
    tags: ["Rust", "Compilers", "Assembly"],
    icon: <Code className="w-6 h-6 text-sapphire" />,
    link: "https://github.com/FabioCanavarro/Irridation",
  },
  {
    title: "NeuraLearn",
    description:
      "Led a school research project, designing the hardware and core algorithms while building the firmware with AI assistance. Coordinated a team that created the web dashboard, 3D enclosure, and presentation video.",
    tags: ["Hardware Design", "C++", "Firmware", "AI-Assisted", "IoT", "Research"],
    icon: <Brain className="w-6 h-6 text-pink" />,
    link: "https://github.com/ScholaMates/",
  },
  {
    title: "Agrobiosync",
    description:
      "Led the development of an IoT-based automated farming system (1st place in a school research competition). Programmed the ESP8266 firmware and React dashboard to monitor and control cultivation.",
    tags: ["C++", "IoT", "ESP8266", "React", "Web Dev", "AI-Assisted"],
    icon: <Sparkles className="w-6 h-6 text-green" />,
    link: "https://github.com/FabioCanavarro/Agrobiosync",
  },
  {
    title: "ChronoDomain",
    description:
      "A Minecraft mod that introduces time manipulation mechanics for blocks, entities, and entire chunks. Programmed with AI-assisted code generation.",
    tags: ["Java", "Game Modding", "Minecraft", "AI-Assisted"],
    icon: <Gamepad2 className="w-6 h-6 text-flamingo" />,
    link: "https://github.com/FabioCanavarro/Chrono-Domain",
  },
  {
    title: "Portfolio Website",
    description:
      "My personal portfolio website built to showcase my projects, skills, and music feed. Designed and built with AI-assisted development.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "React", "AI-Assisted"],
    icon: <Code className="w-6 h-6 text-teal" />,
    link: "https://github.com/FabioCanavarro/portfolio",
  },
  {
    title: "Face-Tracking Laser",
    description:
      "May 2024 - Jul 2025 | Offline computer vision pipeline chaining Haar Cascade proposals, ONNX YuNet 5-landmark detection, CSRT tracking, and local ArcFace recognition to drive a 2-axis Arduino pan-tilt laser gimbal.",
    tags: ["Python", "OpenCV", "ONNX YuNet", "CSRT", "ArcFace", "Arduino"],
    icon: <Bot className="w-6 h-6 text-red" />,
    link: "https://github.com/FabioCanavarro/FaceTrackinglaser",
  },
  {
    title: "SortSense",
    description:
      "Oct 2026 - Present | Smart waste-sorting bin pairing dual-core ESP32-S3 firmware (PSRAM-buffered camera streaming over WebSockets and interrupt-driven IR drop verification) with a local fine-tuned YOLO26n FastAPI server.",
    tags: ["ESP32-S3", "C++", "FreeRTOS", "FastAPI", "YOLO26n"],
    icon: <Bot className="w-6 h-6 text-green" />,
    link: "https://github.com/SortSense",
  },
];


import LatestPosts from "./latest-posts";
import Contact from "./contact";
import GithubActivity from "./github-activity";
import { PostData } from "@/lib/posts";

interface MainBodyProps {
  posts: PostData[];
}

const MainBody = ({ posts }: MainBodyProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: easeOut,
      },
    },
  };

  return (
    <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 md:pt-32 md:pb-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Hero Section */}
        <section className="text-center mb-20">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4 text-mauve"
            variants={itemVariants}
          >
            Fabio Canavarro
          </motion.h1>
          <AnimatedText
            text="NTHU EECS undergraduate and systems programmer crafting low-level solutions with code."
            el="h2"
            className="text-lg md:text-xl text-subtext0 mb-8"
          />
          <motion.div
            className="flex justify-center space-x-6"
            variants={itemVariants}
          >
            <Link
              href="https://github.com/FabioCanavarro"
              target="_blank"
              rel="noopener noreferrer"
              className="text-subtext1 hover:text-mauve transition-colors duration-300"
            >
              <Github size={28} />
            </Link>
            <Link
              href="https://www.linkedin.com/in/fabio-canavarro-584b232a7/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-subtext1 hover:text-blue transition-colors duration-300"
            >
              <Linkedin size={28} />
            </Link>
            <Link
              href="mailto:fabiocanavarrotoh@gmail.com"
              className="text-subtext1 hover:text-rosewater transition-colors duration-300"
            >
              <Mail size={28} />
            </Link>
          </motion.div>

          {/* Download Resume / CV CTA */}
          <motion.div
            className="flex justify-center mt-6"
            variants={itemVariants}
          >
            <a
              href="/Fabio_Canavarro_Resume.pdf"
              download="Fabio_Canavarro_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-xl bg-mauve/15 hover:bg-mauve/25 text-mauve border border-mauve/30 font-medium text-sm transition-all duration-300 shadow-md shadow-mauve/10 hover:shadow-lg hover:shadow-mauve/20 hover:scale-[1.02] group"
            >
              <FileText className="w-4 h-4 text-mauve group-hover:rotate-12 transition-transform" />
              <span>Download Resume / CV</span>
              <Download className="w-4 h-4 text-rosewater group-hover:translate-y-0.5 transition-transform" />
            </a>
          </motion.div>

          <div className="flex flex-col xl:flex-row items-center justify-center gap-4 mt-8">
            <DiscordPresence />
            <LastfmPresence />
          </div>
        </section>

      <AboutMe /> 

        {/* Experience Section */}
        <motion.section
          className="mb-24 relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <div id="experience" className="absolute -top-24"></div>
          <h2 className="text-3xl font-bold mb-6 text-flamingo flex items-center">
            <Building className="w-6 h-6 mr-3" />
            Experience
          </h2>
          <div className="bg-crust/50 p-6 rounded-xl border border-surface0 backdrop-blur-sm transition-all duration-300 shadow-lg shadow-crust/50 hover:border-flamingo/50 hover:shadow-xl hover:shadow-flamingo/10">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-semibold text-text">
                Head of Web Development
              </h3>
              <span className="text-sm text-subtext1">02/07/2025 - 10/10/2025</span>
            </div>
            <p className="text-md text-blue">Arts&Legend.id (Non-Profit)</p>
            {/* //! Once the website has been fully deployed without lorem ipsum than i can include this */}
            {/* 
                <Link 
                  href="https://artslegendsdeploy.vercel.app/"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-rosewater hover:text-flamingo transition-colors duration-300 group mt-1"
                >
                  View Website
                  <ExternalLink className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              */}
            <p className="mt-4 text-subtext0">
              Led the end-to-end development of the organization&apos;s official
              website. Architected and built a modern, responsive platform using
              Next.js, TypeScript, and Tailwind CSS to support our mission and
              showcase our work.
            </p>
          </div>
        </motion.section>



        {/* Projects Section */}
        <section className="mb-24 relative">
          <div id="projects" className="absolute -top-24"></div>
          <h2 className="text-3xl font-bold mb-8 text-mauve flex items-center">
            <Cpu className="w-6 h-6 mr-3" />
            Featured Projects
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-crust/50 rounded-xl border border-surface0 backdrop-blur-sm overflow-hidden transition-all duration-300 shadow-lg shadow-crust/50 hover:border-mauve/50 hover:shadow-xl hover:shadow-mauve/10 hover:-translate-y-1 flex flex-col h-full"
              >
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center mb-4">
                    {project.icon}
                    <h3 className="text-xl font-semibold ml-3 text-text">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-subtext0 mb-4 min-h-[120px]">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`text-xs px-2 py-1 rounded-full border ${
                          tag === "AI-Assisted"
                            ? "bg-teal/10 text-teal border-teal/30"
                            : "bg-crust text-mauve border-surface2"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium text-rosewater hover:text-flamingo transition-colors duration-300 group mt-auto pt-4"
                  >
                    View on GitHub
                    <ExternalLink className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>



        {/* Open Source Contributions */}
        <OpenSource />

        <GithubActivity />

        <LatestPosts posts={posts} />

        <Contact />
      </motion.div>
    </main>
  );
};

export default MainBody;
