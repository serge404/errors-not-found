import { useState } from 'react';
import Link from 'next/link'; 

const iconsData = [
  { id: 'blog', src: '/icons/journal.png', label: 'Blog', positionClass: 'top-8 left-8', link: '/blog' },
  { id: 'about', src: '/icons/person.png', label: 'About', positionClass: 'top-8 right-8', link: '/about' },
  { id: 'work', src: '/icons/laptop.png', label: 'Work', positionClass: 'bottom-10 left-8', link: '/work' },
  { id: 'contact', src: '/icons/phone.png', label: 'Contact', positionClass: 'bottom-10 right-8', link: '/contact' },
];

export default function DesktopSimulation() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Icons positioned at corners */}
      {iconsData.map(({ id, src, label, positionClass, link}) => (
        <div
          key={id}
          className={`absolute ${positionClass} cursor-pointer`}
        >
          <Link href={(link)}>
            <div
              className="flex flex-col items-center w-24 cursor-pointer transition-transform transform hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] hover:animate-glitch"
            >

              <img src={src} alt={`${label} icon`} className="w-16 h-16" />
              <span className="mt-1 text-lg font-bold text-white text-center">
                {label}
              </span>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
