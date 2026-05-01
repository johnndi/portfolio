import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { IoClose, IoSend } from 'react-icons/io5';
import '../styles/ai-agent.css';

interface Message {
	id: string;
	text: string;
	sender: 'user' | 'emma';
	timestamp: Date;
}

export const AiAgent = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [messages, setMessages] = useState<Message[]>([
		{
			id: '1',
			text: "Hi! I'm Emma, John's AI assistant. How can I help you today? Feel free to ask about his projects, skills, or book a meeting! 🚀",
			sender: 'emma',
			timestamp: new Date(),
		},
	]);
	const [inputValue, setInputValue] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const messagesEndRef = useRef<HTMLDivElement>(null);

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
	};

	useEffect(() => {
		scrollToBottom();
	}, [messages]);

	const generateEmmaResponse = (userMessage: string): string => {
		const lowerMessage = userMessage.toLowerCase();

		// Project inquiries
		if (lowerMessage.includes('erp') || lowerMessage.includes('school')) {
			return 'Great question! The School ERP system is a full-stack application I built with React, Node.js, and PostgreSQL. It manages student records, attendance, grades, and administrative tasks. It demonstrates expertise in both frontend UI/UX and robust backend architecture.';
		}

		if (lowerMessage.includes('packet') || lowerMessage.includes('analyzer')) {
			return 'The Packet Analyzer is a custom network analysis tool showcasing deep knowledge of network protocols and packet inspection. Built using JavaScript/Node.js, it captures and analyzes network traffic for debugging and security auditing purposes.';
		}

		if (
			lowerMessage.includes('network') ||
			lowerMessage.includes('vlans') ||
			lowerMessage.includes('infrastructure')
		) {
			return 'I have experience with VLANs, network segmentation, and infrastructure administration. This includes setting up secure network environments, monitoring traffic with Wireshark, and implementing best practices for IT Support and network stability.';
		}

		// IT Support/Admin queries
		if (
			lowerMessage.includes('support') ||
			lowerMessage.includes('admin') ||
			lowerMessage.includes('experience')
		) {
			return 'John has transitioned from ICT Trainee and IT Support roles to Full-Stack Development. This background gives him unique insights into infrastructure, troubleshooting, and building solutions that work in real-world environments.';
		}

		// Scheduling/Hiring
		if (
			lowerMessage.includes('hire') ||
			lowerMessage.includes('book') ||
			lowerMessage.includes('meeting') ||
			lowerMessage.includes('schedule')
		) {
			return 'Perfect! You can book a meeting with John here: https://calendly.com/john-ndirangu 📅 Feel free to choose a time that works for you!';
		}

		// Tech stack
		if (
			lowerMessage.includes('tech') ||
			lowerMessage.includes('stack') ||
			lowerMessage.includes('skills')
		) {
			return "John works with React, Node.js, Express, PostgreSQL, MySQL, and Tailwind CSS. He's also experienced with Docker, Figma for design, and has deep knowledge of network administration tools.";
		}

		// GitHub/Projects
		if (
			lowerMessage.includes('github') ||
			lowerMessage.includes('projects') ||
			lowerMessage.includes('repository')
		) {
			return "Check out John's work on GitHub: https://github.com/johnndi 🔥 He has several projects including the School ERP system, Packet Analyzer, and various network administration tools.";
		}

		// Education
		if (
			lowerMessage.includes('education') ||
			lowerMessage.includes('degree') ||
			lowerMessage.includes('university')
		) {
			return "John is pursuing a Bachelor of Science in Computer Technology at Murang'a University of Technology and earned his Full Stack Development certification from teach2give in 2024.";
		}

		// Contact
		if (
			lowerMessage.includes('contact') ||
			lowerMessage.includes('email') ||
			lowerMessage.includes('linkedin')
		) {
			return 'You can reach John at john.ndirangu1143@gmail.com or connect on LinkedIn: https://www.linkedin.com/in/john-ndirangu-079777288/ 💼';
		}

		// Default response
		return "That's an interesting question! Could you be more specific? I can help with John's projects, technical skills, experience, or scheduling a meeting. What would you like to know? 😊";
	};

	const handleSendMessage = async () => {
		if (!inputValue.trim()) return;

		// Add user message
		const userMessage: Message = {
			id: Date.now().toString(),
			text: inputValue,
			sender: 'user',
			timestamp: new Date(),
		};

		setMessages((prev) => [...prev, userMessage]);
		setInputValue('');
		setIsLoading(true);

		// Simulate API delay and generate response
		setTimeout(() => {
			const emmaResponse: Message = {
				id: (Date.now() + 1).toString(),
				text: generateEmmaResponse(inputValue),
				sender: 'emma',
				timestamp: new Date(),
			};
			setMessages((prev) => [...prev, emmaResponse]);
			setIsLoading(false);
		}, 800);
	};

	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			handleSendMessage();
		}
	};

	return (
		<>
			{/* Floating Action Button */}
			<motion.button
				className='fab-button'
				onClick={() => setIsOpen(!isOpen)}
				whileHover={{ scale: 1.1 }}
				whileTap={{ scale: 0.95 }}
				initial={{ scale: 0 }}
				animate={{ scale: 1 }}
				transition={{ type: 'spring', stiffness: 260, damping: 20 }}
			>
				{isOpen ? <IoClose size={24} /> : <span className='emma-icon'>✨</span>}
			</motion.button>

			{/* Chat Modal */}
			<AnimatePresence>
				{isOpen && (
					<>
						<motion.div
							className='chat-overlay'
							onClick={() => setIsOpen(false)}
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
						/>
						<motion.div
							className='chat-modal'
							initial={{ opacity: 0, scale: 0.8, y: 20 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.8, y: 20 }}
							transition={{ type: 'spring', stiffness: 260, damping: 20 }}
						>
							<div className='chat-header'>
								<div>
									<h3>Emma</h3>
									<p>John's AI Assistant</p>
								</div>
								<button
									className='close-btn'
									onClick={() => setIsOpen(false)}
								>
									<IoClose size={20} />
								</button>
							</div>

							<div className='chat-messages'>
								{messages.map((message) => (
									<motion.div
										key={message.id}
										className={`message ${message.sender}`}
										initial={{ opacity: 0, y: 10 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.3 }}
									>
										<div className='message-content'>{message.text}</div>
									</motion.div>
								))}
								{isLoading && (
									<motion.div
										className='message emma'
										initial={{ opacity: 0, y: 10 }}
										animate={{ opacity: 1, y: 0 }}
									>
										<div className='message-content'>
											<div className='typing-indicator'>
												<span></span>
												<span></span>
												<span></span>
											</div>
										</div>
									</motion.div>
								)}
								<div ref={messagesEndRef} />
							</div>

							<div className='chat-input-area'>
								<input
									type='text'
									value={inputValue}
									onChange={(e) => setInputValue(e.target.value)}
									onKeyPress={handleKeyPress}
									placeholder='Ask me anything...'
									disabled={isLoading}
									className='chat-input'
								/>
								<button
									onClick={handleSendMessage}
									disabled={isLoading || !inputValue.trim()}
									className='send-btn'
								>
									<IoSend size={18} />
								</button>
							</div>
						</motion.div>
					</>
				)}
			</AnimatePresence>
		</>
	);
};
