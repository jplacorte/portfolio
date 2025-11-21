export default function Header() {
	return (
		<header className="flex items-center justify-between bg-gray-800 p-4 text-white">
			<h1 className="text-2xl font-bold">Acme Inc</h1>
			<nav>
				<ul className="flex gap-4">
					<li>
						<a className="hover:text-gray-400" href="/">
							Home
						</a>
					</li>
					<li>
						<a className="hover:text-gray-400" href="/about">
							About
						</a>
					</li>
					<li>
						<a className="hover:text-gray-400" href="/contact">
							Contact
						</a>
					</li>
				</ul>
			</nav>
		</header>
	);
}
