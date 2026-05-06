"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export default function GsapReveal() {
    useEffect(() => {
        if (typeof window === "undefined") return;

        gsap.registerPlugin(ScrollTrigger);

        const els = gsap.utils.toArray<HTMLElement>(".reveal");
        if (!els.length) return;

        // Use ScrollTrigger.batch for performant staggered reveals
        ScrollTrigger.batch(els, {
            interval: 0.12,
            batchMax: 6,
            start: "top 85%",
            onEnter: (batch) => {
                gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    duration: 0.8,
                    ease: "power3.out",
                    stagger: 0.07,
                });
            },
            onEnterBack: (batch) => {
                gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    duration: 0.7,
                    ease: "power3.out",
                    stagger: 0.06,
                });
            },
            onLeave: (batch) => {
                gsap.to(batch, { opacity: 0, y: 18, duration: 0.5, ease: "power1.in" });
            },
        });

        // Images: small pop on load if they are already in view
        const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("img.image-zoom"));
        imgs.forEach((img) => {
            if (img.complete) {
                gsap.set(img, { scale: 1, opacity: 1, filter: "blur(0px)" });
            } else {
                img.addEventListener("load", () => {
                    gsap.fromTo(
                        img,
                        { scale: 0.995, opacity: 0, filter: "blur(6px)" },
                        { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "power2.out" }
                    );
                });
            }
        });

        return () => {
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, []);

    return null;
}
