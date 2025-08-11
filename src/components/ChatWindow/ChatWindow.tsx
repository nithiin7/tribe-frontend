'use client';
import { SyntheticEvent, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { bindActionCreators } from '@reduxjs/toolkit';
import * as chatActions from '@store/chat/actions';
import toast from 'react-hot-toast';

import SearchInput from '@components/utils/SearchInput';
import ChatCard from '@components/ChatCard';
import ChatMessaging from '@components/ChatMessaging';
import CreateChatModal from '@components/modals/CreateChatModal';

import styles from './ChatWindow.module.scss';

interface Props {
	className?: string;
	variant?: string;
}

const ChatWindow = (props: Props) => {
	const { className, variant } = props;

	const [searchText, setSearchText] = useState(null);

	const dispatch = useAppDispatch();
	const actions = bindActionCreators(chatActions, dispatch);

	const { id } = useAppSelector((state) => state.auth.user);
	const { Chats } = useAppSelector((state) => state.chat);
	const { selectedChat } = useAppSelector((state) => state.chat);

	const [isModalOpen, setIsModalOpen] = useState(false);

	const openModal = () => {
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setIsModalOpen(false);
	};

	const fetchChats = async (keyword?: string) => {
		keyword = keyword ?? '';
		try {
			await (
				actions.getUserChats({
					userId: id,
					keyword: keyword,
				}) as unknown as {
					unwrap: () => unknown;
				}
			).unwrap();
		} catch (err) {
			toast.error('Some error occurred');
		}
	};

	const searchChats = async (e: any) => {
		setSearchText(e.target?.value);
	};

	useEffect(() => {
		const delay = 500;
		const debounce = setTimeout(() => {
			if (searchText !== null) {
				fetchChats(searchText);
			}
		}, delay);
		return () => {
			clearTimeout(debounce);
		};
	}, [searchText]);

	useEffect(() => {
		fetchChats();
	}, []);

	return (
		<div
			className={`${styles.ChatWindow} ${
				styles[`ChatWindow__${variant}`]
			} ${className}`}
		>
			<div className="Chats__list">
				<div className="Chats__search">
					<SearchInput
						variant="secondary"
						placeholder="Search..."
						onChange={(e: SyntheticEvent) => searchChats(e)}
					/>
					<button onClick={openModal}>
						<i className="fi fi-sr-add"></i>
					</button>
				</div>
				{Chats.length > 0 && (
					<div className="Chats__icon">
						{Chats?.map((chat, index) => {
							return <ChatCard key={index} chat={chat} />;
						})}
					</div>
				)}
			</div>
			<div className="Chats__window">
				{selectedChat?.chatId != null ? (
					<ChatMessaging fetchChats={fetchChats} />
				) : (
					<div className="Chats__welcome">
						<i className="fi fi-rr-messages"></i>
						<h1>No chat selected</h1>
						<div className="Chats__content">
							Use the left menu to select an existing chat or start a new one
							with a tenant
						</div>
					</div>
				)}
			</div>
			<CreateChatModal
				isModalOpen={isModalOpen}
				closeModal={closeModal}
				fetchChats={fetchChats}
			/>
		</div>
	);
};

export default ChatWindow;
