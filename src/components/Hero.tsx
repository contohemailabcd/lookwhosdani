import { FaLocationArrow } from "react-icons/fa6";
import React, { ReactNode } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import BlurText from "./BlurText";
import ShinyText from "./ShinyText";
// import "../app/globals.css";

const Hero = () => {
  const handleAnimationComplete = (): void => {
    // noop or add analytics / state updates when the animation completes
  };

  return (
    <div className="pb-20 pt-36">
      {/**
       *  UI: Spotlights
       *  Link: https://ui.aceternity.com/components/spotlight
       */}
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      {/**
       *  UI: grid
       *  change bg color to bg-black-100 and reduce grid color from
       *  0.2 to 0.03
       */}
      <div
        className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center"
      >
        {/* Radial gradient for the container to give a faded look */}
        <div
          // chnage the bg to bg-black-100, so it matches the bg color and will blend in
          className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <p className="uppercase tracking-widest text-md text-center text-blue-100 max-w-100">
            INNOVATING AT THE SPEED OF CODE
          </p>
          {/**
           *  Link: https://ui.aceternity.com/components/text-generate-effect
           *
           *  change md:text-6xl, add more responsive code
           */}
          <ShinyText
            text={
              <TextGenerateEffect
                words="Designing Tomorrow Realities with Today’s Code"
                className="text-center text-[40px] md:text-5xl lg:text-6xl"
              />
            }
            disabled={false}
            speed={3}
            className="custom-class"
          />
          {/* <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
            Hi! I&apos;m Dhani, a Web Developer and Data Analyst enthusiast.
          </p> */}
          <BlurText
            delay={150}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="text-2xl text-[40px] md:text-5xl lg:text-6xl font-bold text-center"
          />

          <ShinyText
            text="Hi! I'm Dhani, a Web Developer and Data Analyst enthusiast."
            disabled={false}
            speed={3}
            className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl"
          />
          <a href="#about">
            <MagicButton
              title="Tanya AI"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
