import {
	configureStore,
	Action,
	ThunkAction,
	ThunkDispatch,
	combineReducers,
} from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from '@store/storage';

import authSlice from './auth';
import userSlice from './user';
import apartmentSlice from './apartment';
import chatSlice from './chat';
import messageSlice from './message';

const reducers = combineReducers({
	auth: authSlice,
	user: userSlice,
	apartment: apartmentSlice,
	chat: chatSlice,
	message: messageSlice,
});

const persistConfig = {
	key: 'root',
	timeout: 100,
	manualPersist: true,
	storage: storage,
	whitelist: ['auth'],
};

const persistedReducer = persistReducer(persistConfig, reducers);

export const store = configureStore({
	reducer: persistedReducer,
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			serializableCheck: false,
		}),
});

export type AppDispatch = ThunkDispatch<RootState, void, Action>;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
	ReturnType,
	RootState,
	unknown,
	Action<string>
>;
