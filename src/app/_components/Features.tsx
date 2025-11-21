export default function Features() {
	return (
		<section className="bg-gray-800 py-16 text-white">
			<div className="container mx-auto px-4">
				<h2 className="mb-8 text-center text-4xl font-bold">Features</h2>
				<div className="grid grid-cols-1 gap-8 md:grid-cols-3">
					<div className="flex flex-col items-center">
						<svg
							className="h-12 w-12 text-blue-500"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M12 14l9-5-9-5-9 5 9 5z"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
							/>
							<path
								d="M12 14l6.16-3.422A12.083 12.083 0 0112 21a12.083 12.083 0 01-6.16-10.422L12 14z"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
							/>
						</svg>
						<h3 className="mt-4 text-2xl font-bold">Feature 1</h3>
						<p className="mt-2 text-center">
							Discover our amazing features that will revolutionize your workflow.
						</p>
					</div>
					<div className="flex flex-col items-center">
						<svg
							className="h-12 w-12 text-blue-500"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M12 14l9-5-9-5-9 5 9 5z"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
							/>
							<path
								d="M12 14l6.16-3.422A12.083 12.083 0 0112 21a12.083 12.083 0 01-6.16-10.422L12 14z"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
							/>
						</svg>
						<h3 className="mt-4 text-2xl font-bold">Feature 2</h3>
						<p className="mt-2 text-center">
							Our platform is designed to be intuitive and easy to use.
						</p>
					</div>
					<div className="flex flex-col items-center">
						<svg
							className="h-12 w-12 text-blue-500"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M12 14l9-5-9-5-9 5 9 5z"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
							/>
							<path
								d="M12 14l6.16-3.422A12.083 12.083 0 0112 21a12.083 12.083 0 01-6.16-10.422L12 14z"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
							/>
						</svg>
						<h3 className="mt-4 text-2xl font-bold">Feature 3</h3>
						<p className="mt-2 text-center">
							Get started in minutes and see the results for yourself.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
