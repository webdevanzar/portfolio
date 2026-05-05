"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Skills from "@/components/Skills/Skills";
import Projects from "@/components/Projects/Projects";
import SystemThinking from "@/components/SystemThinking/SystemThinking";
import Contact from "@/components/Contact/Contact";

const LoadingScreen = dynamic(
  () => import("@/components/UI/LoadingScreen"),
  { ssr: false }
);
const CustomCursor = dynamic(
  () => import("@/components/UI/CustomCursor"),
  { ssr: false }
);
const Navbar = dynamic(
  () => import("@/components/UI/Navbar"),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <SystemThinking />
        <Contact />
      </main>
    </>
  );
}
