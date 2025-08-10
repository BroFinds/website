import { services } from "../data/services";
import { CheckCircle } from "lucide-react";

export default function service() {
	return (
		<section id="services" className="py-24 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-20 scroll-animate fade-up">
					<h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
						Our Digital Solutions
					</h2>
					<p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
						From concept to deployment, we deliver comprehensive digital
						solutions that transform your business and exceed your expectations
						across all platforms.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{services.map((service, index) => (
						<div
							key={index}
							className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-purple-200 transition-all duration-500 hover:transform hover:scale-105 hover:-translate-y-3 scroll-animate fade-up cursor-pointer relative overflow-hidden"
							style={{ animationDelay: `${index * 100}ms` }}
						>
							{/* Background Gradient on Hover */}
							<div
								className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`}
							></div>

							<div
								className={`inline-flex p-4 rounded-2xl ${service.color} mb-6 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg relative z-10`}
							>
								<service.icon className="h-8 w-8" />
							</div>

							<h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300 relative z-10">
								{service.title}
							</h3>
							<p className="text-gray-600 leading-relaxed mb-6 relative z-10">
								{service.description}
							</p>

							{/* Features List */}
							<ul className="space-y-2 mb-6 relative z-10">
								{service.features.map((feature, idx) => (
									<li
										key={idx}
										className="flex items-center text-sm text-gray-500"
									>
										<CheckCircle className="h-4 w-4 text-green-500 mr-2" />
										{feature}
									</li>
								))}
							</ul>

							<div
								className={`h-1 w-0 bg-gradient-to-r ${service.gradient} group-hover:w-full transition-all duration-500 rounded-full relative z-10`}
							></div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
