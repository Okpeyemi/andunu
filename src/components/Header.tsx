"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const menuItems = [
		{ href: "#features", label: "Fonctionnalités" },
		{ href: "#how", label: "Comment ça marche" },
		{ href: "#contact", label: "Contact" },
	];

	const closeMenu = () => setIsMenuOpen(false);

	return (
		<>
			<motion.header
				className="fixed inset-x-0 top-0 z-50"
				initial={{ y: -100, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
			>
				<div className="w-full max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70 border border-black/5 shadow-sm rounded-full mt-2 sm:mt-4">
					<Link href="/" className="heading text-primary text-lg sm:text-xl font-black">
						Andunu
					</Link>

					{/* Desktop Navigation */}
					<nav className="hidden md:flex items-center gap-4 lg:gap-6">
						{menuItems.map((item) => (
							<a
								key={item.href}
								href={item.href}
								className="text-sm text-foreground font-semibold hover:opacity-80 transition-opacity"
							>
								{item.label}
							</a>
						))}
					</nav>

					<div className="flex items-center gap-2 sm:gap-3">
						{/* CTA Button */}
						<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
							<Link
								href="#get-started"
								className="inline-flex items-center justify-center rounded-full bg-primary text-background px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold"
							>
								Commencer
							</Link>
						</motion.div>

						{/* Mobile Menu Button */}
						<motion.button
							className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-foreground/5 transition-colors"
							onClick={() => setIsMenuOpen(!isMenuOpen)}
							whileTap={{ scale: 0.95 }}
							aria-label="Toggle menu"
						>
							{isMenuOpen ? (
								<X className="w-5 h-5 text-foreground" />
							) : (
								<Menu className="w-5 h-5 text-foreground" />
							)}
						</motion.button>
					</div>
				</div>
			</motion.header>

			{/* Mobile Menu Overlay */}
			<AnimatePresence>
				{isMenuOpen && (
					<>
						{/* Backdrop */}
						<motion.div
							className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 md:hidden"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={closeMenu}
						/>

						{/* Menu Panel */}
						<motion.div
							className="fixed top-20 right-4 left-4 bg-background border border-foreground/10 rounded-2xl shadow-2xl z-50 md:hidden overflow-hidden"
							initial={{ opacity: 0, y: -20, scale: 0.95 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: -20, scale: 0.95 }}
							transition={{ duration: 0.2 }}
						>
							<nav className="flex flex-col p-4">
								{menuItems.map((item, index) => (
									<motion.a
										key={item.href}
										href={item.href}
										className="px-4 py-3 text-base font-semibold text-foreground hover:bg-foreground/5 rounded-lg transition-colors"
										onClick={closeMenu}
										initial={{ opacity: 0, x: -20 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: index * 0.1 }}
									>
										{item.label}
									</motion.a>
								))}
								<div className="h-px bg-foreground/10 my-2" />
								<motion.a
									href="#get-started"
									className="px-4 py-3 text-base font-semibold text-primary hover:bg-primary/5 rounded-lg transition-colors"
									onClick={closeMenu}
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.3 }}
								>
									S&apos;inscrire
								</motion.a>
							</nav>
						</motion.div>
					</>
				)}
			</AnimatePresence>
		</>
	);
}
