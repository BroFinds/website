/* About Section */
import { Award, Star, Users, TrendingUp } from "lucide-react";
import { capabilities } from "../data/capabilities";

export default function About() {
	return (
		<section id="about" className="py-24 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="max-w-4xl mx-auto scroll-animate slide-right">
					{/* Heading */}
					<h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">
						About BRF Digital
					</h2>
					<p className="text-xl text-gray-600 mb-6 leading-relaxed">
						We're a team of passionate digital innovators dedicated to
						transforming businesses through cutting-edge technology and creative
						solutions.
					</p>
					<p className="text-lg text-gray-600 mb-12 leading-relaxed">
						With years of experience in web development, mobile apps we combine
						technical expertise with creative vision to deliver exceptional
						results that drive growth and success.
					</p>

					{/* Company Values */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
						{[
							{
								icon: Award,
								title: "Excellence",
								desc: "Delivering top-quality solutions",
							},
							{
								icon: Users,
								title: "Collaboration",
								desc: "Working closely with our clients",
							},
							{
								icon: TrendingUp,
								title: "Growth",
								desc: "Driving measurable results",
							},
							{
								icon: Star,
								title: "Innovation",
								desc: "Using cutting-edge technology",
							},
						].map((value, index) => (
							<div
								key={index}
								className="flex items-start space-x-3 group hover:bg-purple-50 p-4 rounded-xl transition-all duration-300"
							>
								<div className="bg-purple-100 p-3 rounded-lg group-hover:bg-purple-200 transition-colors duration-300">
									<value.icon className="h-6 w-6 text-purple-600" />
								</div>
								<div>
									<h4 className="font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
										{value.title}
									</h4>
									<p className="text-sm text-gray-600">{value.desc}</p>
								</div>
							</div>
						))}
					</div>

					{/* Project Stats */}
					<div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
						{capabilities.map((stat, index) => (
							<div key={index} className="group">
								<div
									className={`text-4xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300 ${stat.color}`}
								>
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
