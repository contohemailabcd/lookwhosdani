import React from "react";
import { motion } from "framer-motion";

const MagicButton = ({
  title,
  icon,
  position,
  handleClick,
  otherClasses,
}: {
  title: string;
  icon: React.ReactNode;
  position: string;
  handleClick?: () => void;
  otherClasses?: string;
}) => {
  return (
    <motion.button
      className="relative inline-flex h-12 w-full md:w-50 md:mt-10 overflow-hidden rounded-lg p-[1px] focus:outline-none"
      onClick={handleClick}
    >
      {/* Animated Border Gradient - PENTING: inset-[-1000%] agar melebihi ukuran button */}
      <motion.span
        className="absolute inset-[-1000%] rounded-lg"
        style={{
          background:
            "conic-gradient(from 90deg at 50% 50%, #E2CBFF 0%, #393BB2 50%, #E2CBFF 100%)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />

      {/* Inner Content - PENTING: relative z-10 agar di atas gradient */}
      <span
        className={`relative z-10 inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-7 text-sm font-medium text-white backdrop-blur-3xl gap-2 ${otherClasses}`}
      >
        {position === "left" && icon}
        {title}
        {position === "right" && icon}
      </span>
    </motion.button>
  );
};

export default MagicButton;
