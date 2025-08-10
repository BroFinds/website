import { useState, useEffect } from "react";

export function useHomeFunctions() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const [scrollY, setScrollY] = useState(0);
	const [isScrolled, setIsScrolled] = useState(false);

	// Loading + scroll detection
	useEffect(() => {
		const timer = setTimeout(() => {
			setIsLoading(false);
		}, 2500);

		const handleScroll = () => {
			setScrollY(window.scrollY);
			setIsScrolled(window.scrollY > 50);
		};
		window.addEventListener("scroll", handleScroll);

		return () => {
			clearTimeout(timer);
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	// IntersectionObserver for animations
	useEffect(() => {
		if (isLoading) return;

		const observerOptions = {
			threshold: 0.1,
			rootMargin: "0px 0px -50px 0px",
		};

		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("animate-in");
				}
			});
		}, observerOptions);

		const animateElements = document.querySelectorAll(".scroll-animate");
		animateElements.forEach((el) => observer.observe(el));

		return () => {
			observer.disconnect();
		};
	}, [isLoading]);

	const scrollToSection = (sectionId: string) => {
		const element = document.getElementById(sectionId);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
		setIsMenuOpen(false);
	};

	return {
		isMenuOpen,
		setIsMenuOpen,
		isLoading,
		setIsLoading,
		scrollY,
		isScrolled,
		scrollToSection,
	};
}
