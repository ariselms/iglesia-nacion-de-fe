"use client";
import { useEffect, useRef } from "react";
import {
	MessageSquareHeart,
	Phone,
	Mail,
	MessageCircle,
	MapPin
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ContactStatic() {
	const containerRef = useRef(null);

	useEffect(() => {
		gsap.registerPlugin(ScrollTrigger);

		const ctx = gsap.context(() => {
			gsap.from(".gsap-item", {
				y: 50,
				opacity: 0,
				duration: 1,
				stagger: 0.15, // Delays each item by 0.15s
				ease: "power3.out",
				scrollTrigger: {
					trigger: containerRef.current,
					start: "top 80%", // Starts when top of component is 80% down viewport
					toggleActions: "play none none reverse"
				}
			});
		}, containerRef);

		return () => ctx.revert();
	}, []);

	return (
		<div
			ref={containerRef}
			className="bg-white dark:bg-gray-900 px-0 py-16">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
					{/* Main Grid Layout */}
					<div className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-3">
						{/* Left Column: Title & Description */}
						<div>
							<div className="gsap-item flex flex-col items-start gap-x-3 mb-4">
								<MessageSquareHeart className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
								<h2 className="text-pretty text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
									Ponte en Contacto
								</h2>
							</div>
							<p className="gsap-item mt-4 text-base/7 text-gray-600 dark:text-gray-400">
								Estamos aquí para servirte. Si tienes alguna petición de
								oración, duda o deseas más información sobre nuestros horarios,
								no dudes en comunicarte.
							</p>
						</div>

						{/* Right Column: Cards Grid */}
						<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-2 lg:gap-8">
							{/* Card 1: Teléfono */}
							<div className="gsap-item rounded-2xl bg-gray-50 p-10 dark:bg-gray-800/50">
								<div className="flex items-center gap-x-3">
									<Phone className="h-6 w-6 text-white" />
									<h3 className="text-base/7 font-semibold text-gray-900 dark:text-white">
										Teléfono
									</h3>
								</div>
								<dl className="mt-3 space-y-1 text-sm/6 text-gray-600 dark:text-gray-400">
									<div>
										<dt className="sr-only">Número</dt>
										<dd>
											<a
												href="tel:+13014377532"
												className="font-semibold text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 transition-colors">
												+1 (301) 437-7532
											</a>
										</dd>
									</div>
								</dl>
							</div>

							{/* Card 2: Correo Electrónico */}
							<div className="gsap-item rounded-2xl bg-gray-50 p-10 dark:bg-gray-800/50">
								<div className="flex items-center gap-x-3">
									<Mail className="h-6 w-6 text-white" />
									<h3 className="text-base/7 font-semibold text-gray-900 dark:text-white">
										Correo Electrónico
									</h3>
								</div>
								<dl className="mt-3 space-y-1 text-sm/6 text-gray-600 dark:text-gray-400">
									<div>
										<dt className="sr-only">Correo Electrónico</dt>
										<dd>
											<a
												href="mailto:info@naciondefe.com?subject=Pregnta Website"
												className="font-semibold text-yellow-400 hover:text-yellow-500 transition-colors">
												info@naciondefe.com
											</a>
										</dd>
									</div>
								</dl>
							</div>

							{/* Card 3: WhatsApp */}
							<div className="gsap-item rounded-2xl bg-gray-50 p-10 dark:bg-gray-800/50">
								<div className="flex items-center gap-x-3">
									<MessageCircle className="h-6 w-6 text-white" />
									<h3 className="text-base/7 font-semibold text-gray-900 dark:text-white">
										WhatsApp
									</h3>
								</div>
								<dl className="mt-3 space-y-1 text-sm/6 text-gray-600 dark:text-gray-400">
									<div>
										<dt className="sr-only">Chat</dt>
										<dd>
											<a
												href="https://wa.me/13014377532"
												className="font-semibold text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 transition-colors">
												Enviar Mensaje
											</a>
										</dd>
									</div>
								</dl>
							</div>

							{/* Card 4: Dirección */}
							<div className="gsap-item rounded-2xl bg-gray-50 p-10 dark:bg-gray-800/50">
								<div className="flex items-center gap-x-3">
									<MapPin className="h-6 w-6 text-white" />
									<h3 className="text-base/7 font-semibold text-gray-900 dark:text-white">
										Dirección
									</h3>
								</div>
								<dl className="mt-3 space-y-1 text-sm/6 not-italic text-gray-600 dark:text-gray-400">
									<a
										className="font-semibold text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 transition-colors"
										href="https://maps.app.goo.gl/9evpSQN9mL54ZFiPA">
										Abrir Mapa
									</a>
								</dl>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
