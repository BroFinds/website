export default function loading() {
	return (
		<div className="fixed inset-0 bg-white flex items-center justify-center z-50">
			<div className="text-center">
				<div className="flex space-x-2 justify-center mb-4">
					<div
						className="w-3 h-3 bg-purple-600 rounded-full animate-bounce"
						style={{ animationDelay: "0ms" }}
					></div>
					<div
						className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"
						style={{ animationDelay: "150ms" }}
					></div>
					<div
						className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce"
						style={{ animationDelay: "300ms" }}
					></div>
				</div>
				<p className="text-gray-600 font-medium animate-fade-in">
					Building Your Digital Future
				</p>
			</div>
		</div>
	);
}
