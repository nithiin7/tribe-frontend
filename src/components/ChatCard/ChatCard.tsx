import { useState } from 'react';
import CryptoJS from 'crypto-js';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { ChatRoom } from 'types/types';
import { setSelectedChat } from '@store/chat';
import Image from 'next/image';

import styles from './ChatCard.module.scss';
import Avatar from '@assets/jpgs/avatar.jpg';

interface Props {
	variant?: string;
	chat: ChatRoom;
}

const ChatCard = (props: Props) => {
	const { variant, chat } = props;

	const [typing, setTyping] = useState<boolean>(false);

	const dispatch = useAppDispatch();

	const { OnlineUsers, selectedChat } = useAppSelector((state) => state.chat);
	console.log(setTyping);

	return (
		<div className={`${styles.ChatCard} ${styles[`ChatCard__${variant}`]} `}>
			{chat && (
				<div
					className={`ChatCard__container ${
						selectedChat?.chatId == chat.chatId
							? 'ChatCard__container--active'
							: ''
					}`}
					onClick={() => {
						dispatch(
							setSelectedChat({ chatId: chat?.chatId, userId: chat?.userId })
						);
					}}
				>
					<div className="ChatCard__user">
						<div className="ChatCard__img">
							<Image
								src={Avatar}
								height={100}
								width={100}
								alt="profile image"
								quality={100}
							/>
							<span
								className={`ChatCard__status ${
									OnlineUsers?.some((user) => user?.userId == chat?.userId)
										? 'ChatCard__status--active'
										: ''
								}`}
							></span>
						</div>

						<div className="ChatCard__Details">
							<div className="ChatCard__User">{chat.name}</div>
							{typing ? (
								<span>Typing...</span>
							) : (
								<div className="ChatCard__preview">
									{CryptoJS.AES.decrypt(chat.lastMessage, 'secret').toString(
										CryptoJS.enc.Utf8
									)}
									{}
								</div>
							)}
						</div>
					</div>
					<div className="ChatCard__column">
						<div className="ChatCard__time">{chat.lastMessageTime}</div>
						{chat.unreadMessages == 0 ? null : (
							<span className="ChatCard__unread">{chat.unreadMessages}</span>
						)}
					</div>
				</div>
			)}
		</div>
	);
};

export default ChatCard;
