import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface ListeningCircle {
  id: string;
  title: string;
  host_id: string;
  participant_count: number;
  start_time: string;
}

interface Post {
  id: string;
  content: string;
  author_id: string;
  created_at: string;
  like_count: number;
  liked_by_user: boolean;
}

interface SessionState {
  currentCircle: ListeningCircle | null;
  isRecording: boolean;
  feedPosts: Post[];
  feedOffset: number;
  feedLoading: boolean;
  activeCircles: ListeningCircle[];
  circlesLoading: boolean;
}

const initialState: SessionState = {
  currentCircle: null,
  isRecording: false,
  feedPosts: [],
  feedOffset: 0,
  feedLoading: false,
  activeCircles: [],
  circlesLoading: false,
};

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    setCurrentCircle: (state, action: PayloadAction<ListeningCircle | null>) => {
      state.currentCircle = action.payload;
    },
    setIsRecording: (state, action: PayloadAction<boolean>) => {
      state.isRecording = action.payload;
    },
    setFeedPosts: (state, action: PayloadAction<Post[]>) => {
      state.feedPosts = action.payload;
      state.feedOffset = 0;
    },
    appendFeedPosts: (state, action: PayloadAction<Post[]>) => {
      state.feedPosts = [...state.feedPosts, ...action.payload];
      state.feedOffset += action.payload.length;
    },
    setFeedLoading: (state, action: PayloadAction<boolean>) => {
      state.feedLoading = action.payload;
    },
    updatePost: (state, action: PayloadAction<Post>) => {
      const index = state.feedPosts.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.feedPosts[index] = action.payload;
      }
    },
    likePost: (state, action: PayloadAction<string>) => {
      const post = state.feedPosts.find((p) => p.id === action.payload);
      if (post) {
        post.liked_by_user = true;
        post.like_count += 1;
      }
    },
    unlikePost: (state, action: PayloadAction<string>) => {
      const post = state.feedPosts.find((p) => p.id === action.payload);
      if (post) {
        post.liked_by_user = false;
        post.like_count -= 1;
      }
    },
    setActiveCircles: (state, action: PayloadAction<ListeningCircle[]>) => {
      state.activeCircles = action.payload;
    },
    setCirclesLoading: (state, action: PayloadAction<boolean>) => {
      state.circlesLoading = action.payload;
    },
    clearSession: (state) => {
      state.currentCircle = null;
      state.isRecording = false;
      state.feedPosts = [];
      state.feedOffset = 0;
      state.activeCircles = [];
    },
  },
});

export const {
  setCurrentCircle,
  setIsRecording,
  setFeedPosts,
  appendFeedPosts,
  setFeedLoading,
  updatePost,
  likePost,
  unlikePost,
  setActiveCircles,
  setCirclesLoading,
  clearSession,
} = sessionSlice.actions;

export default sessionSlice.reducer;
