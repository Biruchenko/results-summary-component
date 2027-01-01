import { Card } from './components/Card.jsx';
function Header() {
	return (
		<>
			<header>
				<h1 className="sr-only">Results Summary Component</h1>
			</header>
		</>
	);
}

function Main() {
	return (
		<main id="main">
			<Card />
		</main>
	);
}

function Footer() {
	return (
		<>
			<footer>
				<div className="attribution">
					Challenge by{' '}
					<a href="https://www.frontendmentor.io?ref=challenge" target="_blank" rel="noopener noreferrer">
						Frontend Mentor
					</a>
				</div>
			</footer>
		</>
	);
}

function App() {
	return (
		<>
			<Header />
			<Main />
			<Footer />
		</>
	);
}

export default App;
