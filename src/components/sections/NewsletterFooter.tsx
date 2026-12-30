"use client";

import React from "react";
import Image from "next/image";
import { AI_ASSISTANTS } from "@/config/ask-ai";

/**
 * Footer Component
 * Includes:
 * 1. AI Summary section with links to various AI assistants.
 * 2. Decorative dot-grid footer block.
 */
export default function NewsletterFooter() {
  return (
    <footer className="w-full">
      {/* AI Summary Section */}
      <div className="relative z-50 bg-background">
        <div className="relative p-8 flex flex-col items-center text-center">
          <h3 className="text-[18px] md:text-[20px] font-medium leading-[1.4] text-title tracking-tight mb-5">
            Request an AI summary of Kevin.
          </h3>

          <div className="flex items-center gap-6 mb-6">
            {AI_ASSISTANTS.map((assistant) => (
              <a
                key={assistant.name}
                href={assistant.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
                title={`Ask ${assistant.name} about Kevin`}
              >
                <Image src={assistant.logo} alt={assistant.name} width={28} height={28} />
              </a>
            ))}
          </div>
        </div>
        <div className="dashed-separator"></div>
      </div>

      {/* Decorative Footer Block */}
      <div className="relative z-50 bg-background">
        <div className="relative p-3">
          <div className="w-full h-[60px] sm:h-[100px] dot-grid"></div>
        </div>
      </div>
    </footer>
  );
}