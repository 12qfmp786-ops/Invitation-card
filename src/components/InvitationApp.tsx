"use client";

import { useState } from "react";
import { coupleNames } from "@/data/wedding";
import Ceremony from "./Ceremony";
import CoverScreen from "./CoverScreen";
import DressCode from "./DressCode";
import FloatingActions from "./FloatingActions";
import Gallery from "./Gallery";
import GiftBox from "./GiftBox";
import Guestbook from "./Guestbook";
import Hero from "./Hero";
import Reception from "./Reception";
import RsvpModal from "./RsvpModal";
import Schedule from "./Schedule";
import Venue from "./Venue";

export default function InvitationApp() {
  const [opened, setOpened] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);

  if (!opened) {
    return <CoverScreen onOpen={() => setOpened(true)} />;
  }

  return (
    <main className="min-h-svh bg-[#f3f0e8]">
      <div className="mx-auto w-full max-w-[920px] bg-cream shadow-[0_20px_80px_rgba(80,70,50,0.08)]">
        <Hero />
        <div className="reveal">
          <Ceremony />
        </div>
        <div className="reveal" style={{ animationDelay: "0.05s" }}>
          <Gallery />
        </div>
        <div className="reveal" style={{ animationDelay: "0.08s" }}>
          <Reception onRsvp={() => setRsvpOpen(true)} />
        </div>
        <div className="reveal">
          <Venue />
        </div>
        <div className="reveal">
          <DressCode />
        </div>
        <div className="reveal">
          <Schedule />
        </div>
        <div className="reveal">
          <Guestbook />
        </div>
        <div className="reveal">
          <GiftBox />
        </div>
        <footer className="px-6 pb-16 text-center font-script text-3xl text-ink-soft">With love, {coupleNames()}</footer>
      </div>
      <FloatingActions playOnMount={opened} />
      <RsvpModal open={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </main>
  );
}
