export default function Hero() {
	return (
		<section className="flex h-[calc(100vh-80px)] flex-col items-center justify-center bg-gray-900 text-white">
			<h1 className="text-5xl font-bold">Welcome to Acme Inc</h1>
			<p className="mt-4 text-lg">
				We build the best products in the world.
			</p>
			<button className="mt-8 rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
				Get Started
			</button>
		</section>
	);
}
