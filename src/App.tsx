import Loading from "./components/LoadingScreen/Loading";
import Header from "./components/Navigation/Header";
import Hero from "./components/Hero";
import Services from "./components/Service";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Navigation/Footer";
import { useHomeFunctions } from "./hooks/useHomeFunctions";

function App() {
	const { isLoading } = useHomeFunctions();
	if (isLoading) {
		return <Loading />;
	}

	return (
		<div className="min-h-screen bg-white">
			<Header />
			<Hero />
			<Services />
			<Portfolio />
			<About />
			<Contact />
			<Footer />
		</div>
	);
}

export default App;
