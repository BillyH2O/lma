"use client";

import Image from "next/image";
import Link from "next/link";

import { footerData } from "./data/footer";

export default function Footer() {
  return (
    <footer className="w-full bg-black py-12 px-4 sm:px-6 md:px-8 border-t border-gray-800">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row justify-between gap-12 mb-8">
          {/* Logo et description */}
          <div className="flex flex-col items-center lg:items-start max-w-md">
            <Link href="/" className="mb-4">
              <Image
                src="/logo.png"
                alt="LMA Industries"
                width={100}
                height={50}
                className="object-contain w-24 h-12 sm:w-[100px] sm:h-[50px]"
              />
            </Link>
            <p className="text-gray-400 text-sm text-center lg:text-left">
              {footerData.description}
            </p>
          </div>

          {/* Liens groupés */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
            {footerData.linkGroups.map((group) => (
              <div key={group.label} className="flex flex-col">
                <h3 className="text-white font-semibold text-sm uppercase mb-4">
                  {group.label}
                </h3>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.title}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-gray-500 text-sm text-center">
            {footerData.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
