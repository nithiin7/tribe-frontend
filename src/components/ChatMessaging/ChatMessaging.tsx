'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import Picker from 'emoji-picker-react';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { bindActionCreators } from '@reduxjs/toolkit';
import * as messageActions from '@store/message/actions';
import * as chatActions from '@store/chat/actions';
import SpeechRecognition, {
	useSpeechRecognition,
} from 'react-speech-recognition';
import CryptoJS from 'crypto-js';

import styles from './ChatMessaging.module.scss';
import Avatar from '@assets/jpgs/avatar.jpg';
import { convertDateTime } from '@helpers/dateFormat';
import { updateNewMessage } from '@store/message';

const { timeZone } = Intl.DateTimeFormat().resolvedOptions();

interface Props {
	className?: string;
	variant?: string;
	fetchChats: () => void;
}

const ChatMessaging = (props: Props) => {
	const { className, variant, fetchChats } = props;

	const [inputValue, setInputValue] = useState<string>('');
	const [apiCallInProgress, setApiCallInProgress] = useState<boolean>(false);
	const [showPicker, setShowPicker] = useState<boolean>(false);

	const chatContainerRef = useRef(null);

	const { Chats, OnlineUsers, selectedChat } = useAppSelector(
		(state) => state.chat
	);
	const currentChat = Chats.filter(
		(chat) => chat.chatId == selectedChat?.chatId
	);

	const { id } = useAppSelector((state) => state.auth.user);

	const dispatch = useAppDispatch();
	const messageAction = bindActionCreators(messageActions, dispatch);
	const chatAction = bindActionCreators(chatActions, dispatch);

	const { Message, NewMessage } = useAppSelector((state) => state.message);

	const { transcript, listening, interimTranscript, finalTranscript } =
		useSpeechRecognition();

	const handleMicClick = () => {
		if (listening) {
			SpeechRecognition.stopListening();
		} else {
			SpeechRecognition.startListening();
		}
	};

	const handleSpeechRecognition = () => {
		if (finalTranscript) {
			setInputValue((prevValue) => prevValue + ' ' + transcript);
		}
	};

	const onEmojiClick = (event: any) => {
		setInputValue((prevInput) => prevInput + event.emoji);
		setShowPicker(false);
	};

	const fetchMessages = async () => {
		try {
			const res: any = await (
				messageAction.getUserMessages({
					chatRoomId: selectedChat?.chatId,
				}) as unknown as {
					unwrap: () => unknown;
				}
			).unwrap();

			if (!res?.success) {
				toast.error(res.message);
			} else {
				scrollChatToBottom();
			}
		} catch (err) {
			toast.error('Some error occurred');
		}
	};

	const sendMessage = async () => {
		if (apiCallInProgress) {
			return;
		}
		if (inputValue !== '') {
			const encryptedMessage = CryptoJS.AES.encrypt(
				inputValue,
				'secret'
			).toString();

			try {
				setApiCallInProgress(true);
				const res: any = await (
					messageAction.sendMessage({
						chatRoomId: selectedChat?.chatId,
						senderId: id,
						receiverId: selectedChat?.userId,
						content: encryptedMessage,
					}) as unknown as {
						unwrap: () => unknown;
					}
				).unwrap();

				if (!res?.success) {
					toast.error(res.message);
				} else {
					setApiCallInProgress(false);
					setInputValue('');
					setTimeout(() => {
						dispatch(updateNewMessage(new Date()));
					}, 300);
				}
			} catch (err) {
				toast.error('Some error occurred');
				setApiCallInProgress(false);
			}
		} else {
			toast.error('No message');
			setApiCallInProgress(false);
		}
	};

	const setMessageRead = async () => {
		try {
			await (
				chatAction.readMessage({
					chatRoomId: selectedChat?.chatId,
					userId: id,
				}) as unknown as {
					unwrap: () => unknown;
				}
			).unwrap();
		} catch (err) {
			toast.error('Some error occurred');
		}
	};

	const handleKeyPress = (event: any) => {
		if (event.key == 'Enter') {
			sendMessage();
		}
	};

	const scrollChatToBottom = () => {
		if (chatContainerRef.current) {
			const container = chatContainerRef.current as HTMLDivElement;
			container.scrollTop = container.scrollHeight;
		}
	};

	useEffect(() => {
		fetchMessages();
		setMessageRead();
		const timer = setTimeout(() => {
			fetchChats();
		}, 500);

		return () => clearTimeout(timer);
	}, [selectedChat]);

	useEffect(() => {
		if (finalTranscript != null) {
			handleSpeechRecognition();
		}
	}, [interimTranscript, finalTranscript]);

	useEffect(() => {
		fetchMessages();
		fetchChats();
	}, [NewMessage]);

	return (
		<div
			className={`${styles.ChatMessaging} ${
				styles[`ChatMessaging__${variant}`]
			} ${className}`}
		>
			<div className="ChatMessaging__navbar">
				<div className="ChatMessaging__image">
					<Image
						src={Avatar}
						alt="profile image"
						height={100}
						width={100}
						quality={100}
					/>
				</div>
				<div className="ChatMessaging__details">
					<h3>{currentChat[0]?.name}</h3>
					<span>
						{OnlineUsers?.some((user) => user?.userId == currentChat[0]?.userId)
							? 'Online'
							: 'Offline'}
					</span>
				</div>
			</div>
			<div className="ChatMessaging__chats" ref={chatContainerRef}>
				{Message.map((message: any) =>
					message.receiverId == id ? (
						<div key={message.id} className="Chat__user">
							<div className="User__Message">
								{CryptoJS.AES.decrypt(message.content, 'secret').toString(
									CryptoJS.enc.Utf8
								)}
							</div>
							<div className="User__Time">
								{convertDateTime(message.createdAt!, timeZone)}
							</div>
						</div>
					) : (
						<div key={message.id} className="Chat__receiver">
							<div className="Receiver__Container">
								<div className="Receiver__Message">
									{CryptoJS.AES.decrypt(message.content, 'secret').toString(
										CryptoJS.enc.Utf8
									)}
								</div>
								<div className="Receiver__Time">
									{convertDateTime(message.createdAt!, timeZone)}
								</div>
							</div>
						</div>
					)
				)}
			</div>
			<div className="ChatMessaging__toolbar">
				<div className="ChatMessaging__input">
					<input
						type="text"
						placeholder="Enter your message here"
						value={inputValue}
						onChange={(e) => setInputValue(e.target.value)}
						onKeyPress={handleKeyPress}
					/>
					<div className="ChatMessaging__mic">
						{listening ? (
							<i
								className="fi fi-sr-microphone-slash"
								onClick={handleMicClick}
							></i>
						) : (
							<i className="fi fi-sr-microphone" onClick={handleMicClick}></i>
						)}
					</div>
					<div className="ChatMessaging__emoji">
						<i
							className="fi fi-br-grin"
							onClick={() => setShowPicker((val) => !val)}
						></i>
					</div>
					{showPicker && (
						<div className="color__picker">
							<Picker onEmojiClick={onEmojiClick} />
						</div>
					)}
					<button
						className={`ChatMessaging__button ${
							inputValue == '' ? 'ChatMessaging__button--disabled' : ''
						}`}
						onClick={sendMessage}
					>
						Send
					</button>
				</div>
			</div>
		</div>
	);
};

export default ChatMessaging;
