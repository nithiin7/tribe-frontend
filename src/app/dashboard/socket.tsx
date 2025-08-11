'use client';
import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { updateOnlineUsers } from '@store/chat';
import { OnlineUser } from 'types/types';
import { updateNewMessage } from '@store/message';

export default function SocketWrapper({ children }: React.PropsWithChildren) {
	const [socket, setSocket] = useState<any>(null);
	const { id } = useAppSelector((state) => state.auth.user);
	const { selectedChat } = useAppSelector((state) => state.chat);
	const { NewMessage, Message } = useAppSelector((state) => state.message);

	const dispatch = useAppDispatch();

	useEffect(() => {
		const initializeSocket = async () => {
			try {
				const newSocket = io(`${process.env.NEXT_PUBLIC_SOCKET_URL}`);
				setSocket(newSocket);

				return () => {
					newSocket.disconnect();
				};
			} catch (error) {
				console.error('Error initializing socket:', error);
			}
		};

		initializeSocket();
	}, [id]);

	useEffect(() => {
		if (socket == null) return;

		socket.emit('addNewUser', id);
		socket.on('getOnlineUsers', (res: OnlineUser[]) => {
			dispatch(updateOnlineUsers(res));
		});

		return () => {
			socket.off('getOnlineUsers');
		};
	}, [socket, id, dispatch]);

	useEffect(() => {
		if (socket == null) return;

		socket.emit('addNewUser', id);
		socket.on('getOnlineUsers', (res: OnlineUser[]) => {
			dispatch(updateOnlineUsers(res));
		});

		return () => {
			socket.off('getOnlineUsers');
		};
	}, [socket, id, dispatch]);

	useEffect(() => {
		if (socket == null) return;

		socket.emit('sendMessage', {
			message: Message,
			NewMessage: NewMessage,
			receiverId: selectedChat.userId,
			chatId: selectedChat.chatId,
		});
	}, [NewMessage]);

	useEffect(() => {
		if (socket == null) return;

		socket.on('getMessage', (res: any) => {
			if (selectedChat.chatId != res.chatId) return;

			// dispatch(updateMessage(res.message));
			dispatch(updateNewMessage(res.NewMessage));
		});

		return () => {
			socket.off('getMessage');
		};
	}, [socket, Message]);

	return <>{children}</>;
}
