{
	/* Floating Navigation */
}
import { X, Menu, Mail } from "lucide-react";
import { useHomeFunctions } from "../../hooks/useHomeFunctions";
import { navigationLinks } from "../../data/navigationlinks";

export default function Header() {
	const { isScrolled, scrollToSection, isMenuOpen, setIsMenuOpen } =
		useHomeFunctions();
	return (
		<div>
			<nav
				className={`fixed w-full z-50 transition-all duration-500 ${
					isScrolled
						? "bg-white/95 backdrop-blur-lg shadow-xl border-b border-gray-100"
						: "bg-white/90 backdrop-blur-md border-b border-gray-50"
				}`}
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-16">
						{/* Logo */}
						<div className="flex-shrink-0">
							<div
								className="flex items-center space-x-3 cursor-pointer group"
								onClick={() => scrollToSection("home")}
							>
								<span className="text-2xl font-extrabold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
									BROFINDS
								</span>
							</div>
						</div>

						{/* Desktop Navigation */}
						<div className="hidden md:block">
							<div className="ml-10 flex items-baseline space-x-8">
								{navigationLinks.map((item) => (
									<button
										key={item}
										onClick={() => scrollToSection(item.toLowerCase())}
										className="relative text-gray-600 hover:text-purple-600 px-3 py-2 text-sm font-semibold transition-all duration-300 group"
									>
										{item}
										<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:w-full transition-all duration-300 rounded-full"></span>
									</button>
								))}
							</div>
						</div>

						{/* Mobile menu button */}
						<div className="md:hidden">
							<button
								onClick={() => setIsMenuOpen(!isMenuOpen)}
								className="bg-gray-50 p-2 rounded-xl text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300 hover:scale-110"
							>
								{isMenuOpen ? (
									<X className="h-6 w-6" />
								) : (
									<Menu className="h-6 w-6" />
								)}
							</button>
						</div>
					</div>
				</div>

				{/* Mobile Navigation */}
				<div
					className={`md:hidden transition-all duration-300 overflow-hidden ${
						isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
					}`}
				>
					<div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 backdrop-blur-lg border-t border-gray-100">
						{navigationLinks.map((item) => (
							<button
								key={item}
								onClick={() => scrollToSection(item.toLowerCase())}
								className="text-gray-600 hover:text-purple-600 block px-4 py-3 text-base font-medium w-full text-left transition-all duration-300 hover:bg-purple-50 rounded-xl"
							>
								{item}
							</button>
						))}
					</div>
				</div>
			</nav>
			/* Sticky Mobile CTA */
			<div className="fixed bottom-6 right-6 z-40 md:hidden">
				<button
					onClick={() => scrollToSection("contact")}
					className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 animate-pulse-gentle"
				>
					<Mail className="h-6 w-6" />
				</button>
			</div>
		</div>
	);
}
