import { Link } from 'react-router-dom';
import "./index.css";

function MealCard({ meal }) {
  return (
    <article className="meal-card">
      <div className="meal-card__image">
        <img src={meal.image} alt={meal.name} />
      </div>
      <div className="meal-card__header">
        <h3>{meal.name}</h3>
        <span>{meal.price}</span>
      </div>
      <div className="meal-card__footer">
        <p>{meal.description}</p>
        <Link to="/order">
          Order a delivery
        </Link>
      </div>
    </article>
  );
}

export default MealCard;