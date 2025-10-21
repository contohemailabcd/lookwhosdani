"use client";
import { useEffect, useState } from "react";
import { motion, stagger, useAnimate } from "framer-motion";
import { cn } from "@/lib/utils";

export const TextGenerateShinyEffect = ({
  words,
  className,
  shinySpeed = 3,
}: {
  words: string;
  className?: string;
  shinySpeed?: number;
}) => {
  const [scope, animate] = useAnimate();
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);
  const wordsArray = words.split(" ");

  useEffect(() => {
    if (!scope.current) return;

    // Animasi text generate
    animate(
      "span",
      {
        opacity: 1,
      },
      {
        duration: 2,
        delay: stagger(0.2),
      }
    ).then(() => {
      // Setelah text generate selesai, aktifkan shiny effect
      console.log("Text generation complete, activating shiny effect");
      setIsAnimationComplete(true);
    });
  }, [scope, animate]);

  const renderWords = () => {
    return (
      <motion.div
        ref={scope}
        className={cn(
          "relative",
          isAnimationComplete && "animate-shine",
          className
        )}
        style={
          isAnimationComplete
            ? {
                backgroundImage:
                  "linear-gradient(120deg, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 60%)",
                backgroundSize: "200% 100%",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                animationDuration: `${shinySpeed}s`,
              }
            : undefined
        }
      >
        {wordsArray.map((word, idx) => {
          return (
            <motion.span
              key={word + idx}
              className={cn(
                "opacity-0",
                idx > 4 ? "text-purple" : "dark:text-white text-black"
                // isAnimationComplete && "text-[#c1c1c1a4]"
              )}
            >
              {word}{" "}
            </motion.span>
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className={cn("font-bold", className)}>
      <div className="my-4">
        <div className="dark:text-white text-black leading-snug tracking-wide">
          {renderWords()}
        </div>
      </div>
    </div>
  );
};

export default TextGenerateShinyEffect;
