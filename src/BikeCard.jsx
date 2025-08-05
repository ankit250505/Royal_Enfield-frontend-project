import React, { useState } from 'react';

const BikeCard = ({ title, price, image, part1, part2, onRemove }) => {
  const [showmore, setShowmore] = useState(false);

  const handleToggle = () => setShowmore(!showmore);

  return (
    <article className="bike--card">
      <div className="bike__img">
        <img src={image} alt={title} />
      </div>

      <div className="bike__body">
        <div className="bike__header">
          <h1>{title}</h1>
          <p className="bike__price">{price}</p>
        </div>

        <p>
          {part1}
          {!showmore ? (
            <>
              ...
              <button className="readMore__btn" onClick={handleToggle} style={{ marginLeft: '8px' }}>
                Read More
              </button>
            </>
          ) : (
            <>
              {part2}
              <button className="readMore__btn" onClick={handleToggle} style={{ marginLeft: '8px' }}>
                Show Less
              </button>
            </>
          )}
        </p>
      </div>
      <button className="btn remove-btn" onClick={onRemove}>
        <span>×</span>
      </button>
    </article>
  );
};

export default BikeCard;
