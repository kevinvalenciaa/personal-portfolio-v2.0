"use client";

import React from 'react';
import Image from 'next/image';
import { Mail, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

import { ActivityGraph } from '@/components/activity/activity-graph';
import { GithubIcon, LinkedinIcon, SubstackIcon, XIcon } from '@/components/brand-icons';
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip';
import { personalInfo } from '@/config/personal';

const HeroHeader = () => {
  return (
    <div className="w-full">
      <div className="relative z-50 bg-background">
        <div className="relative p-3">
          <div className="w-full h-[60px] sm:h-[140px] dot-grid"></div>
        </div>
        <div className="dashed-separator"></div>
      </div>

      <div className="relative z-50 bg-background">
        <div className="relative p-3">
          <div className="flex items-stretch justify-between relative">
            <div className="flex items-end gap-3">
              {/* Profile image with animation */}
              <motion.div
                className="relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut', delay: 0 }}
              >
                <div className="border border-border rounded-[12px] p-[4px] cursor-pointer hover:brightness-90 transition duration-300 bg-white">
                  <Image
                    alt="Profile"
                    width={90}
                    height={90}
                    className="rounded-[8px] select-none object-cover"
                    src={personalInfo.profileImage}
                  />
                </div>
                <TooltipProvider delayDuration={0}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <a
                        href="https://cansbridgescholars.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute -top-2 -right-2 w-7 h-7 rounded-full border-2 border-white overflow-hidden shadow-sm hover:opacity-80 transition-opacity"
                      >
                        <Image
                          alt="Cansbridge Scholars"
                          width={28}
                          height={28}
                          className="object-cover w-full h-full"
                          src="/cansbridgescholars_logo.jpg"
                        />
                      </a>
                    </TooltipTrigger>
                    <TooltipContent side="top" sideOffset={5} className="z-[100]">
                      <p className="text-primary-foreground/70">Meraki Cohort | Fall 2025</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </motion.div>

              {/* Name and title with animation */}
              <div className="flex flex-col justify-end h-full py-1 select-none">
                <div>
                  <motion.h1
                    className="text-[1.55rem] font-bold leading-[1.08] text-title relative inline-block"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, ease: 'easeOut', delay: 0.2 }}
                  >
                    {personalInfo.name}
                  </motion.h1>
                  <motion.div
                    className="mt-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, ease: 'easeOut', delay: 0.4 }}
                  >
                    <span className="text-muted-foreground text-sm">{personalInfo.title}</span>
                  </motion.div>
                </div>
              </div>
            </div>

          </div>
        </div>
        <div className="dashed-separator"></div>
      </div>

      <div className="relative">
        <div className="relative p-3">
          {/* Summary/Bio section with animation */}
          <motion.div
            className="flex flex-col gap-4 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.6 }}
          >
            <p className="text-[0.875rem] leading-[1.6]">
              Hey! I&apos;m Kevin, a Toronto-based CS student at Queen&apos;s University focused on AI and obsessed with building full-stack AI products.
            </p>
            <p className="text-[0.875rem] leading-[1.6]">
              Currently, I&apos;m a software engineer at Clover Labs <span className="whitespace-nowrap">(<a href="https://www.linkedin.com/posts/mattespoz_its-official-clover-labs-is-the-fastest-activity-7356360002451726338-n4V7?utm_source=share&utm_medium=member_desktop&rcm=ACoAADznI0gBv8H0a0vVr2CpHkYl7TNQwDWxpCs" target="_blank" rel="noopener noreferrer" className="relative inline-block after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full">Canada&apos;s fastest growing startup</a>)</span>, while building a startup in the PropTech space.
            </p>
          </motion.div>

          {/* CTA buttons with animation */}
          <motion.div
            className="flex pt-6 gap-2 select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.8 }}
          >
            <a
              className="w-fit flex items-center bg-[#404040] hover:bg-[#262626] transition-colors duration-300 gap-1.5 px-3 py-2 text-white text-sm font-medium cursor-pointer rounded-[9px] group overflow-hidden"
              href={personalInfo.calLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="relative w-4 h-4 overflow-hidden">
                <Calendar className="absolute inset-0 transition-transform duration-300 ease-out group-hover:-translate-y-6" size={16} />
                <Calendar className="absolute inset-0 translate-y-6 transition-transform duration-300 ease-out group-hover:translate-y-0" size={16} />
              </div>
              Book an intro call
            </a>

            <a
              className="w-fit flex items-center gap-1.5 px-3 py-2 bg-[#f5f5f5] hover:brightness-[0.97] transition-colors duration-300 text-sm text-foreground font-medium border border-border cursor-pointer rounded-[9px] group overflow-hidden"
              href={`mailto:${personalInfo.email}`}
            >
              <div className="relative w-4 h-4 overflow-hidden">
                <Mail className="absolute inset-0 transition-transform duration-300 ease-out group-hover:-translate-y-6" size={16} />
                <Mail className="absolute inset-0 translate-y-6 transition-transform duration-300 ease-out group-hover:translate-y-0" size={16} />
              </div>
              Send an email
            </a>

{/* <a
              className="w-fit flex items-center gap-1.5 px-3 py-2 bg-[#f5f5f5] hover:brightness-[0.97] transition-colors duration-300 text-sm text-foreground font-medium border border-border cursor-pointer rounded-[9px] group overflow-hidden"
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="relative w-4 h-4 overflow-hidden">
                <FileText className="absolute inset-0 transition-transform duration-300 ease-out group-hover:-translate-y-6" size={16} />
                <FileText className="absolute inset-0 translate-y-6 transition-transform duration-300 ease-out group-hover:translate-y-0" size={16} />
              </div>
              View resume
            </a> */}
          </motion.div>

          {/* Socials section with animation */}
          <motion.div
            className="pt-8 pb-4 flex flex-col gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 1.0 }}
          >
            <h2 className="text-sm font-medium text-foreground">
              Here are my <span className="font-semibold text-black">socials</span>
            </h2>
            <div className="flex gap-2 items-center flex-wrap">
              <SocialLink href={personalInfo.socials.github} icon={<GithubIcon size={14} />} label="GitHub" />
              <SocialLink href={personalInfo.socials.linkedin} icon={<LinkedinIcon size={14} />} label="LinkedIn" />
              <SocialLink href={personalInfo.socials.x} icon={<XIcon size={14} />} label="X/Twitter" />
              <SocialLink href={personalInfo.socials.substack} icon={<SubstackIcon size={14} />} label="Substack" />
{/*               <SocialLink href={personalInfo.socials.leetcode} icon={<Code size={14} />} label="LeetCode" /> */}
            </div>
          </motion.div>

          <ActivityGraph />
        </div>
        <div className="dashed-separator mt-6"></div>
      </div>
    </div>
  );
};

const SocialLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center px-2 py-1 bg-[#f5f5f5] hover:bg-[#e5e5e5] transition-colors duration-200 select-none rounded-[6px] text-sm font-medium text-foreground"
  >
    <span className="flex items-center">{icon}</span>
    <span className="ml-1.5">{label}</span>
  </a>
);

export default HeroHeader;
