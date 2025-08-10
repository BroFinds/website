import { TrendingUp, ArrowRight } from "lucide-react";
import { portfolioProjects } from "../data/portfolioProjects";
import fallbackImage from "../assets/images/brftransparent.png";

{
	/* Portfolio Section */
}
export default function Portfolio() {
	return (
		<section id="portfolio" className="py-24 bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-20 scroll-animate fade-up">
					<h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
						Recent Projects
					</h2>
					<p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
						Discover how we've helped businesses across industries achieve their
						digital goals with innovative solutions and measurable results.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{portfolioProjects.map((project, index) => (
						<div
							key={index}
							className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:scale-105 hover:-translate-y-3 scroll-animate fade-up cursor-pointer"
							style={{ animationDelay: `${index * 100}ms` }}
						>
							<div className="relative overflow-hidden">
								<img
									src={project.image}
									alt={project.title}
									onError={(e) => {
										if (e.currentTarget.src !== fallbackImage) {
											e.currentTarget.src = fallbackImage;
										}
									}}
									className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
								<div className="absolute top-4 left-4">
									<span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
										{project.category}
									</span>
								</div>
								<div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
									<div className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
										{project.results}
									</div>
								</div>
							</div>
							<div className="p-8">
								<h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300">
									{project.title}
								</h3>
								<p className="text-gray-600 leading-relaxed mb-4">
									{project.description}
								</p>

								{/* Technologies */}
								<div className="flex flex-wrap gap-2 mb-4">
									{project.technologies.map((tech, idx) => (
										<span
											key={idx}
											className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium"
										>
											{tech}
										</span>
									))}
								</div>

								<div className="flex items-center justify-between">
									<div className="flex items-center text-green-600">
										<TrendingUp className="h-4 w-4 mr-1" />
										<span className="text-sm font-medium">
											{project.results}
										</span>
									</div>
									<ArrowRight className="h-5 w-5 text-purple-600 group-hover:translate-x-2 transition-transform duration-300" />
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
