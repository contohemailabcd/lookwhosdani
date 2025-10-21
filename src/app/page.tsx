"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { identifyVisitor } from "@/lib/fingerprint/identifyVisitor";
import { getNowJakarta } from "@/lib/utility/time";
import GalleryCarousel from "@/components/Gallery";
import MessageForm from "@/components/MessageForm";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import Hero from "@/components/Hero";
import { navItems } from "@/data";
import Sidebar from "@/components/Sidebar";
import StaggeredMenu from "@/components/StaggeredMenu";
import LoginButton from "@/components/LoginButton";
import Gallery from "@/components/Gallery";
import Masonry from "../components/Masonry";

interface VisitorData {
  fingerprint: string;
  jakartaTime: string;
  utcTime: string;
  visitCount?: number;
}

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const items = [
    {
      id: "1",
      img: "https://picsum.photos/id/1015/600/900?grayscale",
      url: "https://example.com/one",
      height: 400,
    },
    {
      id: "2",
      img: "https://picsum.photos/id/1011/600/750?grayscale",
      url: "https://example.com/two",
      height: 250,
    },
    {
      id: "3",
      img: "https://picsum.photos/id/1020/600/800?grayscale",
      url: "https://example.com/three",
      height: 600,
    },
    // ... more items
  ];

  return (
    <main className="relative bg-black flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        <StaggeredMenu />
        <LoginButton />
        <Hero />

        <Masonry
          items={items}
          ease="power3.out"
          duration={0.6}
          stagger={0.05}
          animateFrom="bottom"
          scaleOnHover={true}
          hoverScale={0.95}
          blurToFocus={true}
          colorShiftOnHover={false}
        />

        <Gallery />
        {/* <div className="flex min-h-screen items-center justify-center">
          <LoginButton />
        </div> */}
        {/* <Sidebar /> */}

        {/* <GalleryCarousel /> */}
      </div>
    </main>
  );
}
