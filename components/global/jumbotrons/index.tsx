import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cards } from "@/static/cards";
import Image from "next/image";

export function ChurchSupportSection({
	main_title,
	sub_title,
  bg_image
}: {
	main_title: string;
	sub_title: string;
  bg_image: string;
}) {
	// Register GSAP plugin
	gsap.registerPlugin(useGSAP);
	gsap.registerPlugin(ScrollTrigger);

	const containerRef = useRef(null);
	const bgImageRef = useRef(null);
	const bgImageDarkRef = useRef(null);
	const titleRef = useRef(null);
	const textRef = useRef(null);
	const cardsContainerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		// Function to initialize animations once GSAP is loaded
		const initAnimations = () => {
			// 1. Background Blur Animation
			const bgImages = [bgImageRef.current, bgImageDarkRef.current].filter(
				Boolean
			);

			gsap.fromTo(
				bgImages,
				{ scale: 1.2, filter: "blur(10px)" }, // Start blurred and slightly zoomed
				{
					scale: 1.05,
					filter: "blur(0px)",
					duration: 2.5,
					ease: "power2.inOut",
					scrollTrigger: {
						trigger: containerRef.current,
						start: "top 80%",
						end: "bottom top",
						toggleActions: "play none none reverse"
					}
				}
			);

			// 2. Title and Text Fade Up
			const textElements = [titleRef.current, textRef.current].filter(Boolean);
			gsap.fromTo(
				textElements,
				{ y: 60, opacity: 0 },
				{
					y: 0,
					opacity: 1,
					duration: 1.2,
					stagger: 0.2,
					ease: "power3.out",
					scrollTrigger: {
						trigger: containerRef.current,
						start: "top 75%"
					}
				}
			);

			// 3. Cards Staggered Animation
			if (cardsContainerRef.current) {
				const cards = cardsContainerRef.current.children;
				gsap.fromTo(
					cards,
					{ y: 50, opacity: 0 },
					{
						y: 0,
						opacity: 1,
						duration: 1.2,
						stagger: 0.15,
						ease: "back.out(1.7)",
						scrollTrigger: {
							trigger: cardsContainerRef.current,
							start: "top 85%"
						}
					}
				);
			}
		};

    initAnimations();

		// Cleanup
		return () => {
			if (ScrollTrigger) {
				ScrollTrigger.getAll().forEach((t) => t.kill());
			}
		};
	}, []);

	return (
		<div
			ref={containerRef}
			className="relative isolate overflow-hidden py-24 sm:py-32 bg-black">
			{/* Background Images with Refs for Animation */}
			<Image
				width={1200}
				height={1200}
				ref={bgImageDarkRef}
				alt="Church Sanctuary"
				src={bg_image}
				className="absolute inset-0 -z-10 hidden size-full object-cover object-right opacity-20 md:object-center dark:block will-change-[filter,transform]"
			/>

			{/* Decorative Gradients (Static) */}
			<div className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl">
				<div
					style={{
						clipPath:
							"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"
					}}
					className="aspect-1097/845 w-68.5625rem bg-linear-to-tr from-[#ff4694] to-[#776fff] opacity-10 dark:opacity-20"
				/>
			</div>
			<div className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:top--28rem sm:ml-16 sm:translate-x-0">
				<div
					style={{
						clipPath:
							"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"
					}}
					className="aspect-1097/845 w-68.5625rem bg-linear-to-tr from-[#ff4694] to-[#776fff] opacity-10 dark:opacity-20"
				/>
			</div>

			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-2xl lg:mx-0">
					<h2
						ref={titleRef}
						className="text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl dark:text-white">
						{main_title}
					</h2>
					<p
						ref={textRef}
						className="mt-8 text-pretty text-lg font-medium text-gray-600 sm:text-xl/8 dark:text-gray-300">
						{sub_title}
					</p>
				</div>

				<div
					ref={cardsContainerRef}
					className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-8">
					{cards.map((card) => (
						<div
							key={card.name}
							className="flex gap-x-4 rounded-xl bg-white/30 p-6 ring-1 ring-gray-900/5 backdrop-blur dark:bg-white/5 dark:ring-1 dark:ring-inset dark:ring-white/5 shadow-lg">
							<card.icon
								aria-hidden="true"
								className="h-7 w-5 flex-none text-yellow-600 dark:text-yellow-400"
							/>
							<div className="text-base/7">
								<h3 className="font-semibold text-gray-900 dark:text-white">
									{card.name}
								</h3>
								<p className="mt-2 text-gray-700 dark:text-gray-300">
									{card.description}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
