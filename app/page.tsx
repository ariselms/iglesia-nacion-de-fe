"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, StoreIcon } from "lucide-react";
import {gsap} from "gsap";
import { useGSAP } from "@gsap/react";
import { ContainerParagraph } from "@/components/containers";
import { ChurchSupportSection } from "@/components/global/jumbotrons";
import {CTAStore} from "@/components/global/cta"
import MainHeader from "@/components/global/layouts/main/MainHeader";

export default function Jumbotron() {
  // Register GSAP plugin
  gsap.registerPlugin(useGSAP);

  // State for mobile menu
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	// Refs for animation targets
	const containerRef = useRef<HTMLDivElement>(null);
	const bgImageRef = useRef(null);
	const textRef = useRef(null);
	const person1Ref = useRef(null);
	const person2Ref = useRef(null);

	// 1. Initial Animation Sequence
	useEffect(() => {

		const ctx = gsap.context(() => {
			const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

			// Background Entry
			tl.fromTo(
				bgImageRef.current,
				{ scale: 1.2, filter: "blur(10px)" },
				{
					scale: 1.05,
					filter: "blur(0px)",
					duration: 2.5,
					ease: "power2.inOut"
				}
			);

			// Main Text Content
			tl.fromTo(
				textRef.current,
				{ y: 60, opacity: 0 },
				{ y: 0, opacity: 1, duration: 1.2 },
				"-=1.5"
			);

			// Persons
			tl.fromTo(
				[person1Ref.current, person2Ref.current],
				{ y: 40, opacity: 0, scale: 0.9 },
				{ y: 0, opacity: 1, scale: 1, duration: 1, stagger: 0.2 },
				"-=0.8"
			);
		}, containerRef);

		return () => ctx.revert();
	}, []);

	// 2. Parallax Effect Logic
	useEffect(() => {
		if (gsap) return;

		const handleMouseMove = (e: MouseEvent) => {
			const container = containerRef.current;
			if (!container) return;
			const { left, top, width, height } = container.getBoundingClientRect();
			const clientX = e.clientX - left;
			const clientY = e.clientY - top;
			const x = (clientX / width) * 2 - 1;
			const y = (clientY / height) * 2 - 1;

			// Subtle parallax movement
			gsap.to(bgImageRef.current, {
				x: x * 8,
				y: y * 8,
				duration: 1.5,
				ease: "power2.out"
			});
			gsap.to(textRef.current, {
				x: x * -4,
				y: y * -4,
				duration: 1.5,
				ease: "power2.out"
			});
			gsap.to(person1Ref.current, {
				x: x * -8,
				y: y * -5,
				duration: 1.2,
				ease: "power2.out"
			});
			gsap.to(person2Ref.current, {
				x: x * -10,
				y: y * -6,
				duration: 1.2,
				ease: "power2.out"
			});
		};

		const container = containerRef.current;

		if (container) {
			container.addEventListener("mousemove", handleMouseMove);
		}

		return () => {
			if (container) {
				container.removeEventListener("mousemove", handleMouseMove);
			}
		};

	}, [gsap]);

	return (
		<div
			ref={containerRef}
			className="bg-gray-900 min-h-screen relative overflow-hidden">
			{/* --- main_navigation Header --- */}
      <MainHeader/>

			{/* --- Main Hero Section --- */}
			<div className="relative isolate overflow-hidden pt-14 h-screen flex flex-col justify-center">
				{/* Background Image (Replaces Template's <img>) */}
				<div
					ref={bgImageRef}
					className="absolute inset-0 -z-10 size-full"
					style={{
						backgroundImage:
							'url("/images/nacion-de-fe-maryland-comunidad-adorando.png?auto=format&fit=crop&q=80&w=2000")',
						backgroundSize: "cover",
						backgroundPosition: "center",
						transform: "scale(1.05)"
					}}
				/>

				{/* Overlay for readability */}
				<div className="absolute inset-0 -z-10 bg-black/80" />

				{/* Top Gradient (From Template) */}
				<div
					aria-hidden="true"
					className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
					<div
						style={{
							clipPath:
								"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"
						}}
						className="relative left-[calc(50%-11rem)] aspect-1155/678 w-36.125rem -translate-x-1/2 rotate-30deg bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-72.1875rem"
					/>
				</div>

				{/* Content Container */}
				<div className="mx-auto max-w-5xl px-6 lg:px-8 text-center">
					<div ref={textRef} className="opacity-0">
						{/* Announcement Badge */}
						<div className="hidden sm:mb-8 sm:flex sm:justify-center">
							<div className="relative rounded-full px-3 py-1 text-sm/6 text-gray-300 ring-1 ring-white/10 hover:ring-white/20 backdrop-blur-sm bg-white/5">
								Únete a la visión en Maryland.{" "}
								<Link
									href="/vision-mision"
									className="font-semibold text-yellow-400">
									<span aria-hidden="true" className="absolute inset-0" />
									Leer más <span aria-hidden="true">&rarr;</span>
								</Link>
							</div>
						</div>

						{/* Main Heading */}
						<h1 className="text-balance text-5xl font-extrabold tracking-tight text-white sm:text-7xl drop-shadow-2xl w-full">
							Iglesia Nación de Fé
						</h1>

						{/* Subtext */}
						<ContainerParagraph>
							<p className="mt-8 text-pretty text-lg font-medium text-gray-300 sm:text-xl/8">
								Una comunidad global conectada por propósito y visión. Descubre
								tu lugar en la historia y camina hacia el futuro.
							</p>
						</ContainerParagraph>

						{/* Buttons */}
						<div className="mt-10 flex flex-col items-center justify-center gap-y-6">
							<Link
								href="/tienda"
								className="rounded-md bg-yellow-600 px-5 py-4 text-base font-semibold text-yellow-50 shadow-sm hover:bg-yellow-700 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-white flex items-center transition-colors gap-1.5">
								<span>Apoya Nuestro Ministerio</span> <StoreIcon size={22} />
							</Link>
							<Link
								href="/sobre-nosotros"
								className="text-base font-semibold text-white hover:text-yellow-500 flex items-center gap-1">
								Visión y Misión <ArrowRight size={16} />
							</Link>
						</div>
					</div>

					{/* Persons Section (Added to Template) */}
					<div className="mt-16 flex flex-wrap justify-center gap-12 sm:gap-20">
						{/* Person 1 */}
						<div
							ref={person1Ref}
							className="group flex flex-col items-center opacity-0 cursor-pointer">
							<div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full border-2 border-white/20 shadow-2xl overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:border-yellow-500">
								<Image
                  width={400}
                  height={400}
									src="/images/inglesia-nacion-de-fe-pastor-general-gray-mack.jpeg"
									alt="Gary Mack"
									className="w-full h-full object-cover"
								/>
							</div>
							<div className="mt-3 text-center">
								<h3 className="text-white font-bold text-base">Gary Mack</h3>
								<p className="text-yellow-400 text-xs font-medium uppercase tracking-wide">
									Pastor General
								</p>
							</div>
						</div>

						{/* Person 2 */}
						<div
							ref={person2Ref}
							className="group flex flex-col items-center opacity-0 cursor-pointer">
							<div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full border-2 border-white/20 shadow-2xl overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:border-yellow-500">
								<Image
                  width={150}
                  height={150}
									src="/images/inglesia-nacion-de-fe-pastor-general-denisse-mack.jpeg"
									alt="Denisse Mack"
									className="w-full h-full object-cover"
								/>
							</div>
							<div className="mt-3 text-center">
								<h3 className="text-white font-bold text-base">Denisse Mack</h3>
								<p className="text-emerald-400 text-xs font-medium uppercase tracking-wide">
									Pastora General
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Bottom Gradient (From Template) */}
				<div
					aria-hidden="true"
					className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
					<div
						style={{
							clipPath:
								"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"
						}}
						className="relative left-[calc(50%+3rem)] aspect-1155/678 w-36.125rem -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%+36rem)] sm:w-72.1875rem"
					/>
				</div>
			</div>

			<CTAStore />

			<ChurchSupportSection
				main_title="Bienvenidos a casa"
				sub_title="Nación de Fé Maryland es tu lugar de encuentro con el Padre celestial."
				bg_image="/images/nacion-de-fe-maryland-comunidad-adorando-2.jpeg"
			/>
		</div>
	);
}
