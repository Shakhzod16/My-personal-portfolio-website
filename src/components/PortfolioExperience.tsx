"use client";

import { lazy, Suspense } from "react";
import { motion } from "framer-motion";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { ProjectsSectionLoader } from "@/components/sections/Projects";

const LazyProjects = lazy(() => import("@/components/sections/Projects"));

export default function PortfolioExperience() {
  return (
    <>
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        id="portfolio-main"
      >
        <Hero />
        <About />
        <Skills />
        <Suspense fallback={<ProjectsSectionLoader />}>
          <LazyProjects />
        </Suspense>
        <Contact />
      </motion.main>
      <Footer />
    </>
  );
}
