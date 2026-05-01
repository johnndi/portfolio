import { motion } from 'framer-motion';

type TFloatingBtn = {
	className?: string;
	label: string;
	onClick?: () => void;
	href?: string;
};
export const FloatingButton = ({ label, className, href }: TFloatingBtn) => {
	return (
		<motion.a
			href={href}
			className={`floating-btn ${className}`}
			whileHover={{ scale: 1.05, y: -5 }}
			whileTap={{ scale: 0.95 }}
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5, ease: 'easeOut' }}
		>
			<div>{label}</div>
			<span></span>
		</motion.a>
	);
};
