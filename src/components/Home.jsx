import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from '../store/SocialSlice';
import Card from './Card';
import Loading from './Loading';

const Home = () => {
  const dispatch = useDispatch();
  // Select data and state from the Redux store
  const posts = useSelector((state) => state.posts.items);
  const loading = useSelector((state) => state.posts.loading);
  const error = useSelector((state) => state.posts.error);

  useEffect(() => {
    if (loading === 'idle') {
      dispatch(fetchPosts());
    }
  }, [loading, dispatch]);

  // Handle Loading State
  if (loading === 'pending') {
    return <Loading />;
  }

  // Handle Error State
  if (loading === 'failed') {
    return <div className="error-message">Error: Failed to load posts. {error}</div>;
  }
  
  // Handle Success State
  return (
    <div className="home-container">
      <h2>Latest Posts</h2>
      <div className="post-list">
        {posts.map((post) => (
          <Card key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Home;