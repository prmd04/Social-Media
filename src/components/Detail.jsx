import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectPostById } from '../store/SocialSlice'; 
import { useState } from 'react';

const Detail = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [showParagraph, setShowParagraph] = useState(false);
  
  const post = useSelector(state => selectPostById(state, id));

  if (!post) {
    const loading = useSelector((state) => state.posts.loading);
    if (loading === 'pending' || loading === 'idle') {
      return <div className="detail-container">Loading details...</div>;
    }
    return <div className="error-message detail-container">Post with ID {id} not found.</div>;
  }

  const imageUrl = `https://picsum.photos/300?random=${post.id}`; 

  function showDetail() {
  setShowParagraph(!showParagraph); 
}

  return (
    <div className="detail-container">
      <button onClick={() => navigate('/')} className="back-button">
        ← Back to Home
      </button>
      
      <div className="post-detail">
        <img src={imageUrl} alt={post.title} className="detail-image" />
        <div className="detail-content">
          {/* <h2>{post.title}</h2>
           */}
          {/* Action button to view the author, placed near the top content */}
          <div className="detail-actions">
            <button className='detail-user-button' onClick={showDetail}>Details
            </button>
            <button 
              className="detail-user-button" // New class for styling
              onClick={() => navigate(`/user/${post.userId}`)}
            >
              User Details
            </button>
          </div>
          {showParagraph && <p className="post-body">{post.body}</p>}
          <div className="post-meta">
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;