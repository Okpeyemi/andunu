import Link from "next/link";

export function Header() {
	return (
		<header className="fixed inset-x-0 top-0 z-50">
			<div className="w-full max-w-7xl mx-auto h-16 px-6 sm:px-8 flex items-center justify-between bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70 border border-black/5 shadow-sm rounded-full mt-4">
				<Link href="/" className="heading text-primary text-xl font-black">
					Andunu
				</Link>

				<nav className="hidden md:flex items-center gap-6">
					<a href="#features" className="text-sm text-foreground font-semibold hover:opacity-80">Fonctionnalités</a>
					<a href="#how" className="text-sm text-foreground font-semibold hover:opacity-80">Comment ça marche</a>
					<a href="#contact" className="text-sm text-foreground font-semibold hover:opacity-80">Contact</a>
				</nav>

				<div className="flex items-center gap-3">
					<Link
						href="#get-started"
						className="inline-flex items-center justify-center rounded-full bg-primary text-background px-4 py-2 text-sm font-semibold hover:opacity-90 transition-opacity"
					>
						Commencer
					</Link>
				</div>
			</div>
		</header>
	);
}
