import { ArrowRight } from "lucide-react";
import { useHomeFunctions } from "../hooks/useHomeFunctions";
import { capabilities } from "../data/capabilities";

{
	/* Hero Section */
}
export default function Hero() {
	const { scrollToSection } = useHomeFunctions();
	return (
		<section
			id="home"
			className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 relative overflow-hidden"
		>
			{/* Parallax Background Elements */}
			<div
				className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full opacity-20 animate-float"
				style={{ transform: `translateY(${scrollY * 0.1}px)` }}
			></div>
			<div
				className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-cyan-200 to-blue-200 rounded-full opacity-20 animate-float-delayed"
				style={{ transform: `translateY(${scrollY * -0.1}px)` }}
			></div>
			<div
				className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-full opacity-15 animate-float-slow"
				style={{ transform: `translateY(${scrollY * 0.05}px)` }}
			></div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
				<div className="text-center scroll-animate fade-up">
					{/* Large BRF Logo */}

					<h1 className="text-6xl md:text-8xl font-bold text-gray-900 mb-6 leading-tight">
						Building Your
						<span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 animate-gradient">
							Digital Future
						</span>
					</h1>

					<p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
						We create stunning websites, powerful mobile apps and comprehensive
						social media management that transforms your business.
					</p>

					<div className="flex flex-col sm:flex-row gap-6 justify-center">
						<button
							onClick={() => scrollToSection("contact")}
							className="group bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-10 py-5 rounded-full text-xl font-bold flex items-center justify-center space-x-3 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse-gentle"
						>
							<span>Get Started</span>
							<ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
						</button>
						<button
							onClick={() => scrollToSection("portfolio")}
							className="border-3 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-10 py-5 rounded-full text-xl font-bold transition-all duration-300 hover:scale-105 hover:shadow-xl"
						>
							View Our Work
						</button>
					</div>

					{/* Stats */}
					<div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
						{capabilities.map((stat, index) => (
							<div
								key={index}
								className="text-center group hover:scale-110 transition-transform duration-300"
							>
								<div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2 group-hover:text-blue-600 transition-colors duration-300">
									{stat.number}
								</div>
								<div className="text-gray-600 font-medium">{stat.label}</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
