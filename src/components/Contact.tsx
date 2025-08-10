import { useState } from "react";
import { capabilities } from "../data/capabilities";
import { contactInfo } from "../data/contactInfo";
import { socialLinks } from "../data/socialLinks";

export default function Contact() {
	const [formData, setFormData] = useState({
		firstName: "",
		email: "",
		phone: "",
		message: "",
	});

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		const whatsappNumber = contactInfo
			.find((c) => c.label === "Phone")
			?.value.replace(/\D/g, "");
		if (!whatsappNumber) {
			alert("Phone number not found.");
			return;
		}

		const text = `Hello, I am ${formData.firstName}.\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nProject Details:\n${formData.message}`;
		const encodedText = encodeURIComponent(text);
		window.open(
			`https://wa.me/${whatsappNumber}?text=${encodedText}`,
			"_blank"
		);
	};

	return (
		<section
			id="contact"
			className="py-24 bg-gradient-to-br from-purple-900 via-blue-900 to-cyan-900 text-white relative overflow-hidden"
		>
			{/* Background Pattern */}
			<div className="absolute inset-0 opacity-10">
				<div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-600/20 to-blue-600/20"></div>
				<div
					className="absolute inset-0"
					style={{
						backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
					}}
				></div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
				<div className="text-center mb-20 scroll-animate fade-up">
					<h2 className="text-5xl md:text-6xl font-bold mb-6">
						Let's Build Something Amazing
					</h2>
					<p className="text-xl text-purple-100 max-w-4xl mx-auto leading-relaxed">
						Ready to transform your digital presence? Get in touch and let's
						discuss how we can help bring your vision to life with our
						comprehensive digital solutions.
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
					{/* Contact Form */}
					<div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 scroll-animate slide-right">
						<h3 className="text-3xl font-bold mb-8">Send us a message</h3>
						<form className="space-y-6" onSubmit={handleSubmit}>
							<input
								type="text"
								name="firstName"
								placeholder="First Name"
								value={formData.firstName}
								onChange={handleChange}
								required
								className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-white/20 transition-all duration-300"
							/>
							<input
								type="email"
								name="email"
								placeholder="Email Address"
								value={formData.email}
								onChange={handleChange}
								required
								className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-white/20 transition-all duration-300"
							/>
							<input
								type="tel"
								name="phone"
								placeholder="Phone Number"
								value={formData.phone}
								onChange={handleChange}
								required
								className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-white/20 transition-all duration-300"
							/>
							<textarea
								name="message"
								rows={4}
								placeholder="Tell us about your project..."
								value={formData.message}
								onChange={handleChange}
								required
								className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 resize-none focus:bg-white/20 transition-all duration-300"
							></textarea>
							<button
								type="submit"
								className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl animate-pulse-gentle"
							>
								Send Message
							</button>
						</form>
					</div>

					{/* Contact Info */}
					<div className="space-y-8 scroll-animate slide-left">
						<div>
							<h3 className="text-3xl font-bold mb-8">Get in Touch</h3>
							<div className="space-y-6">
								{contactInfo.map((contact, index) => (
									<a
										key={index}
										href={contact.href}
										className="flex items-center space-x-4 hover:bg-white/10 p-4 rounded-xl transition-all duration-300 group"
									>
										<div className="bg-white/10 p-4 rounded-xl group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
											<contact.icon className="h-6 w-6 text-cyan-400" />
										</div>
										<div>
											<p className="font-bold text-lg">{contact.label}</p>
											<p className="text-purple-100">{contact.value}</p>
										</div>
									</a>
								))}
							</div>
						</div>

						<div>
							<h4 className="text-2xl font-bold mb-6">Follow Us</h4>
							<div className="flex space-x-4">
								{socialLinks.map((social, index) => (
									<a
										key={index}
										href="#"
										className="bg-white/10 hover:bg-white/20 p-4 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg group"
										title={social.name}
									>
										<social.Icon className="h-6 w-6 text-cyan-400 group-hover:text-white transition-colors duration-300" />
									</a>
								))}
							</div>
						</div>

						{/* Quick Stats */}
						<div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
							<h4 className="text-xl font-bold mb-4">Why Choose BRF?</h4>
							<div className="grid grid-cols-2 gap-4">
								{capabilities.map((stat, index) => (
									<div
										key={index}
										className="text-center group hover:scale-110 transition-transform duration-300"
									>
										<div className="text-2xl font-bold text-cyan-400 mb-1">
											{stat.number}
										</div>
										<div className="text-sm text-purple-100">{stat.label}</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
