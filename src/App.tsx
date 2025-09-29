import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { RolesTimeline } from './sections/RolesTimeline';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Achievements } from './sections/Achievements';
import { Education } from './sections/Education';
import { Goals } from './sections/Goals';
import { Contact } from './sections/Contact';
import { GradientBackground } from './components/GradientBackground';
import { Spotlight } from './components/Spotlight';
import { Noise } from './components/Noise';
import { AnimatedGrid, AnimatedGridStyle } from './components/AnimatedGrid';
import { GradientMesh } from './components/GradientMesh';
import useDynamicTitle from './lib/IntersectionObserver';
import Stats from './sections/Stats';
export const App: React.FC = () => {

    useDynamicTitle([
    { id: "home", title: "Vansh - Portfolio" },
    { id: "about", title: "About | Vansh Portfolio" },
    { id: "roles", title: "Roles | Vansh Portfolio" },
    { id: "skills", title: "Skills | Vansh Portfolio" },
    { id: "projects", title: "Projects | Vansh Portfolio" },
    { id: "stats", title: "Stats | Vansh Portfolio" },
    { id: "education", title: "Education | Vansh Portfolio" },
    { id: "achievements", title: "Achievements | Vansh Portfolio" },
    { id: "goals", title: "Goals | Vansh Portfolio" },
    { id: "contact", title: "Contact | Vansh Portfolio" },
  ]);
  
    return (
        <div className="relative min-h-screen bg-background">
            <Noise />
            <Spotlight />
            <GradientMesh />
            <AnimatedGrid />
            <AnimatedGridStyle />
            <GradientBackground />
            <Navbar />
            <main className="container-px space-y-32 sm:space-y-36 md:space-y-40">
                <Hero />
                <About />
                <RolesTimeline />
                <Skills />
                <Projects />
                <Stats />
                <Education />
                <Achievements />
                <Goals />
                <Contact />
            </main>
        </div>
    );
};
