"use client";

import { useNavigationData } from "@/hooks/navigation";
import Link from "next/link";
import Image from "next/image";

export default function MainFooter() {
	const navigation = useNavigationData();

	return (
		<footer className="w-full bg-stone-950 text-blue-50 dark:text-gray-50 py-20">
			<div className="max-w-7xl mx-auto w-full px-12 md:px-10">
				<div className="flex flex-col items-start gap-8">
					<div className="w-full lg:w-4/12 text-blue-50 dark:text-gray-50">
						<Link className="flex items-center" href="/">
							<Image
								alt="Nació de Fé Maryland Logo"
								width={100}
								height={100}
								src="/icons/icon-512x512.png"
								className="h-10 w-auto mr-2"
							/>
							<span className="text-2xl">Nación de Fé Maryland</span>
						</Link>
					</div>
					<div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:mt-4 sm:gap-6">
						<div className="w-full">
							<h3
								className="text-blue-50 dark:text-gray-50 text-lg mb-2 underline underline-offset-4"
								title="Sobre Nosotros">
								Sobre Nosotros
							</h3>
							<div>
								{navigation.company.map((nav) => (
									<div key={nav.href}>
										<Link
											className="text-blue-50 dark:text-gray-50 inline-block mb-2 hover:underline"
											href={nav.href}>
											{nav.name}
										</Link>
									</div>
								))}
							</div>
						</div>
						<div className="w-full">
							<h3
								className="text-blue-50 dark:text-gray-50 text-lg mb-2 underline underline-offset-4"
								title="Sobre Nosotros">
								Apóyanos
							</h3>
							<div>
								{navigation.contribute.map((nav) => (
									<div key={nav.href}>
										<Link
											className="text-blue-50 dark:text-gray-50 inline-block mb-2 hover:underline"
											href={nav.href}>
											{nav.name}
										</Link>
									</div>
								))}
							</div>
						</div>
						<div className="w-full">
							<h3
								className="text-blue-50 dark:text-gray-50 text-lg mb-2 underline underline-offset-4"
								title="Sobre Nosotros">
								Auyda
							</h3>
							<div>
								{navigation.support.map((nav) => (
									<div key={nav.href}>
										<Link
											className="text-blue-50 dark:text-gray-50 inline-block mb-2 hover:underline"
											href={nav.href}>
											{nav.name}
										</Link>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
				<hr className="my-8 text-blue-900 dark:text-gray-900" />
				<div className="w-full sm:flex sm:items-center sm:justify-between">
					<div
						className="text-blue-50 dark:text-gray-50"

					>
            Iglesia Nación de Fé - Maryland {new Date().getFullYear()} &copy; Todos los derechos reservados.
          </div>
					{/* <div className="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
						{navigation.social.map((social, i) => (
							<FooterIcon
								key={i}
								className="text-blue-50 dark:text-gray-50"
								href={social.href}
								icon={social.icon}
							/>
						))}
					</div> */}
				</div>
			</div>
		</footer>
	);
}
