import data from '../data.json';
console.log(data);
export function Card() {
	return (
		<div className="card">
			<div className="card__container">
				<div className="card__wrapper">
					<div className="card__result result">
						<h2 className="result__title title">Your Result</h2>
						<div className="result__score">
							<span className="result__score-value">76</span>
							<span className="result__score-total">of 100</span>
						</div>
						<div className="result__summary">
							<h3 className="result__summary-title">Great</h3>
							<div className="result__summary-text">
								<p>You scored higher than 65% of the people who have taken these tests.</p>
							</div>
						</div>
					</div>
					<div className="card__summary summary">
						<h2 className="summary__title title">Summary</h2>
						<ul className="summary__categories">
							{data.map(item => {
								return (
									<li className={`summary__category category category--${item.category.toLowerCase()}`} key={item.category}>
										<figure className="category__icon">
											<img src={item.icon} alt="" />
										</figure>
										<h3 className="category__name">{item.category}</h3>
										<div className="category__score">
											<span className="category__score-value">{item.score}</span>
											<span className="category__score-separator">/</span>
											<span className="category__score-total">100</span>
										</div>
									</li>
								);
							})}
						</ul>
						<button type="button" className="summary__button">
							<span>Continue</span>
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
