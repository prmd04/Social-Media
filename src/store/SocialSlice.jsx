import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    
    if (!response.ok) {
        throw new Error('Failed to fetch posts');
    }

    const data = await response.json();
    return data; 
  }
);

//  Define the Slice
const postSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    loading: 'idle', 
    error: null,
  },
  reducers: {
   
  },
  
  // Define the Extra Reducers for the Async Thunk
  extraReducers: (builder) => {
    builder
      // Case 1: Fetching has started (Loading state)
      .addCase(fetchPosts.pending, (state) => {
        state.loading = 'pending';
        state.error = null;
      })
      // Case 2: Fetching succeeded (Data received)
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.items = action.payload; // Update state with API data
      })
      // Case 3: Fetching failed (Error occurred)
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.error.message; // Store the error message
        state.items = []; // Clear items on failure
      });
  },
});

// Export the reducer so the store can use it
export default postSlice.reducer;

// Selector helper function for finding a post by ID in a component
export const selectPostById = (state, postId) => 
  state.posts.items.find(post => post.id === Number(postId));