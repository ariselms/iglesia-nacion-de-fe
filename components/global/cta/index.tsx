"use client";
import { useEffect, useRef, useState } from "react";
import { HandCoins, StoreIcon } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function CTAStore() {
  // Register GSAP plugin
	gsap.registerPlugin(useGSAP);
	gsap.registerPlugin(ScrollTrigger);

	const containerRef = useRef(null);

	useEffect(() => {

    if(!gsap) return;

		let ctx = gsap.context(() => {
			// --- Background Animation (Stops when in view) ---
			gsap.to(".bg-anim", {
				backgroundPosition: "50% 50%", // Shift position slightly
				ease: "none",
				scrollTrigger: {
					trigger: containerRef.current,
					start: "top bottom", // Start moving when top enters viewport
					end: "bottom bottom", // Stop moving when fully in view
					scrub: 1 // Smoothly animate linked to scroll bar
				}
			});

			// --- Content Fade In ---
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: containerRef.current,
					start: "top 80%",
					toggleActions: "play none none reverse"
				}
			});

			tl.from(".anim-target", {
				y: 30,
				opacity: 0,
				duration: 1,
				stagger: 0.2,
				ease: "power3.out"
			});
		}, containerRef);

		return () => ctx.revert();
	}, [gsap]);

	return (
		<div
			className="relative overflow-hidden bg-stone-950 isolate"
			ref={containerRef}>
			{/* 1. Background Layer */}
			<div
				className="bg-anim absolute inset-0 -z-20"
				style={{
					// Base color slightly lighter (stone-900) so the stone-950 lines are visible
					backgroundColor: "#1c1917",
					// Gradient lines using #0c0a09 (Stone 950)
					backgroundImage:
						"repeating-linear-gradient(45deg, #1c1917 0px, #1c1917 10px, #0c0a09 10px, #0c0a09 20px), repeating-radial-gradient(circle at 0 0, transparent 0, #0c0a09 1px)",
					backgroundSize: "150% 150%" // Larger size to allow for movement
				}}
			/>

			{/* 2. Black Overlay Layer (Darker: 90% opacity) */}
			<div className="absolute inset-0 -z-10 bg-black/50" />

			{/* 3. Content Layer */}
			<div className="mx-auto max-w-7xl px-6 py-32 lg:px-8 w-full relative z-10">
				<div className="mx-auto text-center lg:mx-0 lg:flex-auto lg:py-16 lg:text-left">
					<h2 className="anim-target text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
						Apoya nuestro ministerio a través de nuestra tienda en línea o
						aporta tu donación
					</h2>

					<p className="anim-target mt-6 text-pretty text-lg/8 text-gray-300">
						Escoge entre una variedad de artículos cristianos que llevan el
						mensaje de la Palabra de Dios
					</p>

					<div className="anim-target mt-10 flex items-center justify-center gap-x-6 lg:justify-start">
						<Link
							href="/tienda"
							className="rounded-md bg-yellow-600 px-5 py-4 text-base font-semibold text-yellow-50 shadow-sm hover:bg-yellow-700 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-white flex items-center transition-all">
							Visitar Tienda <StoreIcon className="h-5 w-5 ml-2" />
						</Link>

						<Link
							href="/donar"
							className="rounded-md bg-emerald-600 px-5 py-4 text-base font-semibold text-emerald-50 shadow-sm hover:bg-emerald-700 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-white flex items-center transition-all">
							Donar <HandCoins className="h-5 w-5 ml-2" />
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
