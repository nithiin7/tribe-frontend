'use client';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { bindActionCreators } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import * as userActions from '@store/user/actions';
import * as chatActions from '@store/chat/actions';
import { setSelectedChat } from '@store/chat';

import Modal from '@components/utils/Modal';
import styles from './CreateChatModal.module.scss';

interface Props {
	className?: string;
	variant?: string;
	isModalOpen: boolean;
	closeModal: () => void;
	fetchChats: () => void;
}

const CreateChatModal = (props: Props) => {
	const { className, variant, isModalOpen, closeModal, fetchChats } = props;

	const dispatch = useAppDispatch();
	const actions = bindActionCreators(userActions, dispatch);
	const chatAction = bindActionCreators(chatActions, dispatch);

	const { id } = useAppSelector((state) => state.auth.user);
	const { Users } = useAppSelector((state) => state.user);

	const filteredUsers = Users.filter((user) => user.id !== id);

	const fetchUsers = async () => {
		try {
			const res: any = await (
				actions.getAllUsers({}) as unknown as {
					unwrap: () => unknown;
				}
			).unwrap();

			if (!res?.success) {
				toast.error(res.message);
			}
		} catch (err) {
			toast.error('Some error occurred');
		}
	};

	const createChat = async (receiverId: number) => {
		try {
			const res: any = await (
				chatAction.createChat({
					senderId: id,
					receiverId: receiverId,
				}) as unknown as {
					unwrap: () => unknown;
				}
			).unwrap();

			if (!res?.success) {
				toast.error(res.message);
			} else {
				toast.success(res.message);
				dispatch(
					setSelectedChat({
						chatId: res.data.chatId,
						userId: receiverId,
					})
				);
				fetchChats();
				closeModal();
			}
		} catch (err) {
			toast.error('Some error occurred');
		}
	};

	useEffect(() => {
		fetchUsers();
	}, []);

	return (
		<div
			className={`${styles.CreateChatModal} ${
				styles[`CreateChatModal__${variant}`]
			} ${className}`}
		>
			<Modal
				isOpen={isModalOpen}
				onClose={closeModal}
				heading="New Chat"
				subHeading="Select a user to start a chat"
			>
				{filteredUsers &&
					filteredUsers.map((user) => (
						<div
							key={user.id}
							className="CreateChat__user"
							onClick={() => {
								createChat(user.id!);
							}}
						>
							{user.firstName}
						</div>
					))}
			</Modal>
		</div>
	);
};

export default CreateChatModal;
