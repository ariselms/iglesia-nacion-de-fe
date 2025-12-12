import React, { useEffect, useRef, useState } from "react";
import { HandCoins, StoreIcon } from "lucide-react";
import Link from "next/link";

export function CTAStore() {
	const containerRef = useRef(null);
	const [gsapReady, setGsapReady] = useState(false);

	// 1. Load GSAP and ScrollTrigger dynamically
	useEffect(() => {
		if (window.gsap && window.ScrollTrigger) {
			setGsapReady(true);
			return;
		}

		const loadScript = (src) => {
			return new Promise((resolve, reject) => {
				const script = document.createElement("script");
				script.src = src;
				script.async = true;
				script.onload = resolve;
				script.onerror = reject;
				document.body.appendChild(script);
			});
		};

		const initGSAP = async () => {
			try {
				if (!window.gsap)
					await loadScript(
						"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
					);
				if (!window.ScrollTrigger)
					await loadScript(
						"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"
					);
				setGsapReady(true);
			} catch (error) {
				console.error("GSAP failed to load", error);
			}
		};

		initGSAP();
	}, []);

	// 2. Run the animation logic once GSAP is ready
	useEffect(() => {
		if (!gsapReady || !containerRef.current) return;

		const gsap = window.gsap;
		const ScrollTrigger = window.ScrollTrigger;

		gsap.registerPlugin(ScrollTrigger);

		let ctx = gsap.context(() => {
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: containerRef.current,
					start: "top 80%", // Starts when top of component hits 80% of viewport
					toggleActions: "play none none reverse"
				}
			});

			// Stagger animation for title, text, and buttons
			tl.from(".anim-target", {
				y: 30,
				opacity: 0,
				duration: 1,
				stagger: 0.2,
				ease: "power3.out"
			});
		}, containerRef);

		return () => ctx.revert();
	}, [gsapReady]);

	return (
		// Outer container for layout/preview purposes
		<div className="bg-stone-950" ref={containerRef}>
			<div className="mx-auto max-w-7xl px-6  py-32 lg:px-8 w-full">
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
							className="rounded-md bg-yellow-600 px-5 py-4 text-base font-semibold text-yellow-50 shadow-sm hover:bg-yellow-700 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-white flex items-center transition-all">
							Donar <HandCoins className="h-5 w-5 ml-2" />
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
