"use client";
import { useState } from "react";
import { usePathname } from "next/navigation"; // 1. Import usePathname
import Image from "next/image";
import Link from "next/link";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Menu, X } from "lucide-react";
import { main_navigation } from "@/static/navigation";

export default function MainHeader() {
	// State for mobile menu
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	// 2. Get current path
	const pathname = usePathname();

	return (
		<header className="absolute inset-x-0 top-0 z-50">
			<nav
				aria-label="Global"
				className="flex items-center justify-between p-6 lg:px-8">
				<div className="flex lg:flex-1">
					<Link href="/" className="-m-1.5 p-1.5">
						<span className="sr-only">Iglesia Nación de Fe</span>
						<Image
							width={150}
							height={150}
							alt="Logo"
							src="/icons/icon-512x512.png"
							className="h-16 w-auto"
						/>
					</Link>
				</div>
				<div className="flex lg:hidden">
					<button
						type="button"
						onClick={() => setMobileMenuOpen(true)}
						className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-300">
						<span className="sr-only">Open main menu</span>
						<Menu aria-hidden="true" className="size-6" />
					</button>
				</div>

				{/* Desktop Menu */}
				<div className="hidden lg:flex lg:gap-x-12">
					{main_navigation.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className={`text-sm/6 font-semibold transition-colors ${
								pathname === item.href
									? "text-yellow-600" // Active Color
									: "text-white hover:text-yellow-600" // Inactive Color
							}`}>
							{item.name}
						</Link>
					))}
				</div>

				<div className="hidden lg:flex lg:flex-1 lg:justify-end">
					{/* remove the next div with hidden class once the login functionality is ready  */}
					<div className="hidden">
						<Link
							href="/log"
							className="text-sm/6 font-semibold text-white hover:text-yellow-600 transition-colors">
							Ingresar <span aria-hidden="true">&rarr;</span>
						</Link>
					</div>
				</div>
			</nav>

			{/* Mobile Menu */}
			<Dialog
				open={mobileMenuOpen}
				onClose={setMobileMenuOpen}
				className="lg:hidden">
				<div className="fixed inset-0 z-50" />
				<DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 p-6 sm:max-w-sm sm:ring-1 sm:ring-white/10">
					<div className="flex items-center justify-between">
						<Link
							href="/"
							className="-m-1.5 p-1.5"
							onClick={() => setMobileMenuOpen(false)} // Close on logo click
						>
							<span className="sr-only">Iglesia Nación de Fe</span>
							<Image
								width={50}
								height={50}
								alt="Nación de Fe Maryland Logo"
								src="/icons/icon-512x512.png"
								className="h-8 w-auto"
							/>
						</Link>
						<button
							type="button"
							onClick={() => setMobileMenuOpen(false)}
							className="-m-2.5 rounded-md p-2.5 text-gray-300">
							<span className="sr-only">Close menu</span>
							<X aria-hidden="true" className="size-6" />
						</button>
					</div>
					<div className="mt-6 flow-root">
						<div className="-my-6 divide-y divide-gray-500/10">
							<div className="space-y-2 py-6">
								{main_navigation.map((item) => (
									<Link
										key={item.name}
										href={item.href}
										// 3. Close menu on click
										onClick={() => setMobileMenuOpen(false)}
										className={`-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold ${
											pathname === item.href
												? "text-yellow-600 bg-white/10" // Active Mobile Style
												: "text-white hover:bg-white/10"
										}`}>
										{item.name}
									</Link>
								))}
							</div>
							<div className="py-6 hidden">
								<Link
									href="/log"
									onClick={() => setMobileMenuOpen(false)}
									className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-white hover:bg-white/10">
									Ingresar
								</Link>
							</div>
						</div>
					</div>
				</DialogPanel>
			</Dialog>
		</header>
	);
}
