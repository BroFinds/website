import { useHomeFunctions } from "../../hooks/useHomeFunctions";
import { socialLinks } from "../../data/socialLinks";
import { contactInfo } from "../../data/contactInfo";
import { navigationLinks } from "../../data/navigationlinks";

export default function Footer() {
	const { scrollToSection } = useHomeFunctions();

	return (
		<footer className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 relative overflow-hidden">
			{/* Background Pattern */}
			<div className="absolute inset-0 opacity-10">
				<div
					className="absolute top-0 left-0 w-full h-full"
					style={{
						backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' ...")`,
					}}
				></div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
					{/* Company Info */}
					<div className="md:col-span-2">
						<div className="flex items-center space-x-3 mb-6">
							<span className="text-2xl font-bold">BROFINDS</span>
						</div>
						<p className="text-blue-100 mb-6 max-w-md leading-relaxed">
							Building Your Digital Future with innovative solutions that drive
							growth and success across all digital platforms.
						</p>

						{/* Social Media */}
						<div className="flex space-x-4">
							{socialLinks.map(({ Icon, name, href }, index) => (
								<a
									key={index}
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									className="bg-white/10 hover:bg-white/20 p-3 rounded-xl transition-all duration-300 hover:scale-110 group"
									title={name}
								>
									<Icon className="h-5 w-5 text-blue-100 group-hover:text-white transition-colors duration-300" />
								</a>
							))}
						</div>
					</div>

					{/* Quick Links */}
					<div>
						<h4 className="text-xl font-bold mb-6">Quick Links</h4>
						<ul className="space-y-3">
							{navigationLinks.map((link) => (
								<li key={link}>
									<button
										onClick={() => scrollToSection(link.toLowerCase())}
										className="text-blue-100 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block"
									>
										{link}
									</button>
								</li>
							))}
						</ul>
					</div>

					{/* Contact Info */}
					<div>
						<h4 className="text-xl font-bold mb-6">Contact</h4>
						<ul className="space-y-3">
							{contactInfo.map(({ label, value, href }, index) => (
								<li key={index}>
									<a
										href={href}
										className="text-blue-100 hover:text-white transition-colors duration-300"
									>
										<strong>{label}:</strong> {value}
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>

				<div className="border-t border-white/20 pt-8 text-center">
					<p className="text-blue-100 text-lg">
						© {new Date().getFullYear()} BRF Digital Solutions. All rights
						reserved. Building Your Digital Future.
					</p>
				</div>
			</div>
		</footer>
	);
}
