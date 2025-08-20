"use client";

import Link from 'next/link';
import GlitchOverlay from '@/components/GlitchOverlay';
import FlickerOverlay from '@/components/FlickerOverlay';
import TearingOverlay from '@/components/TearingOverlay';
import DesktopSimulation from '@/components/DesktopSimuation';
import MusicPlayer from '@/components/MusicPlayer';



export default function Home() {
  return (
    <>
      <GlitchOverlay />

        {/* Logo */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
        <img
          src="/windows.png"
          alt="Logo"
          className="w-48 h-auto"
        />
        </div>

        <DesktopSimulation />

        <FlickerOverlay />
        <TearingOverlay />
        <MusicPlayer />
    </>
  );
}