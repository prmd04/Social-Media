import React from 'react';
import { useNavigate } from 'react-router-dom';

const MAX_BODY_LENGTH = 100;

const Card = ({ post }) => {
  const navigate = useNavigate();
  
  // Truncate the body to fit nicely in the card view, adding "..."
  const truncatedBody = post.body.length > MAX_BODY_LENGTH
    ? post.body.substring(0, MAX_BODY_LENGTH) + '...'
    : post.body;

  const imageUrl = `https://picsum.photos/200?random=${post.id}`;

  return (
    <div className="post-card" onClick={() => navigate(`/item/${post.id}`)}>
      <img src={imageUrl} alt={`Image for post ${post.id}`} className="post-image" />
      <div className="card-content">
        <h3>{post.title}</h3>
        <p>{truncatedBody}</p>
        {post.body.length > MAX_BODY_LENGTH && <span className="read-more">Read More...</span>}
      </div>
    </div>
  );
};

export default Card;