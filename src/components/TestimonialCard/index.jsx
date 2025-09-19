import starFullIcon from './assets/star-full.svg';
import starHalfIcon from './assets/star-half.svg';
import './index.css';

const ratingLevels = { '0.5': starHalfIcon, '1': starFullIcon, };

const TestimonialCard = ({ customer }) => {
  return (
    <article className="testimonial-card">
      <img className="testimonial-card__image" src={customer.image} alt={customer.fullName} />
      <h4>{customer.fullName}</h4>
      <span className="testimonial-card__rating">
        {customer.rating.map((ratingPoint, index) =>
          <img
            className="testimonial-card__star"
            src={ratingLevels[ratingPoint]}
            key={index}
            alt={ratingPoint}
            width="18"
            height="17"
          />
        )}
      </span>
      <blockquote><p>"{customer.says}"</p></blockquote>
    </article>
  );
};

export default TestimonialCard;