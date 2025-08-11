'use client';
import React from 'react';
import { Provider } from 'react-redux';
import { store } from '@store/store';
import { PersistGate } from 'redux-persist/integration/react';
import { persistStore } from 'redux-persist';
import 'regenerator-runtime/runtime';

export default function ProviderWrapper({ children }: React.PropsWithChildren) {
	const persistor = persistStore(store);

	return (
		<html lang="en">
			<body>
				<Provider store={store}>
					<PersistGate persistor={persistor}>{children}</PersistGate>
				</Provider>
			</body>
		</html>
	);
}
