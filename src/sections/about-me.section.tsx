import { motion } from 'framer-motion';
import { SectionTitle } from '../components/section-title.component';
import { projects } from './experienceDAta.ts';
const timeline = [
	{
		title: 'Professional Experience',
		items: [
			{
				title: 'Full Stack Developer',
				place: 'Self-Employed | Freelance',
				timePeriod: '2023 - Present',
				description: (
					<ul>
						<li>
							Built and deployed multiple full-stack web applications using
							React, Node.js, and PostgreSQL
						</li>
						<li>
							Developed School ERP system with user authentication, real-time
							data management, and role-based access control
						</li>
						<li>
							Created responsive UI components and optimized database queries
							for improved performance
						</li>
					</ul>
				),
			},
			{
				title: 'Network Administrator & IT Support',
				place: 'Various Organizations',
				timePeriod: '2021 - 2023',
				description: (
					<ul>
						<li>
							Implemented and maintained network infrastructure including VLAN
							configuration and packet analysis
						</li>
						<li>
							Provided technical support to end-users and performed
							troubleshooting using tools like Wireshark
						</li>
						<li>
							Developed custom packet analyzer tools to monitor network traffic
							and identify anomalies
						</li>
					</ul>
				),
			},
			{
				title: 'ICT Trainee',
				place: 'Various Internships',
				timePeriod: '2020 - 2021',
				description: (
					<ul>
						<li>
							Gained foundational knowledge in IT support, system
							administration, and network management
						</li>
						<li>
							Assisted in maintaining network infrastructure and provided user
							technical support
						</li>
						<li>Learned industry best practices and IT security standards</li>
					</ul>
				),
			},
		],
	},
	{
		title: 'Certification',
		items: [
			{
				title: 'Full Stack Developer',
				place: 'teach2give',
				timePeriod: '2024',
				description: (
					<ul>
						<li>
							Earned a Full Stack Development certification from the House of
							Professional Developers.
						</li>
					</ul>
				),
			},
		],
	},
	{
		title: 'Education',
		items: [
			{
				title: 'Bachelor of Science in Computer technology (BSCT)',
				place: 'murang`a university of technology',
				timePeriod: '2021 - Present',
				description: '',
			},
		],
	},
];

export const AboutMe = () => {
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
				delayChildren: 0.2,
			},
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, x: -20 },
		visible: {
			opacity: 1,
			x: 0,
			transition: {
				duration: 0.5,
			},
		},
	};

	return (
		<div>
			<section
				className='about-me container'
				id='about-me'
			>
				<div>
					<SectionTitle
						title='About'
						subTitle='ME'
					/>
				</div>
				<motion.div
					initial='hidden'
					whileInView='visible'
					viewport={{ once: true, amount: 0.3 }}
					variants={containerVariants}
				>
					<div className='intro'>
						<p style={{ marginTop: '20px' }}>
							👋 Hey, I'm john ndirangu, a Full Stack Developer.
						</p>
						<p>
							I've been working with <strong>React</strong> and{' '}
							<strong>Node</strong> for the past <strong>year</strong>, building
							web applications that are fast, scalable and user-friendly.
						</p>
						<p>
							I like solving problems, learning new things, and experimenting
							with different technologies. When I'm not coding, I'm probably
							working on a side project or exploring something new.
						</p>
					</div>
					<div>
						{timeline.map(({ items, title }, idx) => (
							<motion.div
								className='timeline'
								key={idx}
								variants={itemVariants}
							>
								<h1>{title}</h1>
								{items.map(({ title, place, timePeriod, description }, idx) => (
									<motion.div
										className='timeline-list'
										key={idx}
										variants={itemVariants}
									>
										<div className='timeline-item'>
											<p className='designation'>{title}</p>
											<p className='place'>
												{place} | {timePeriod}
											</p>
											<div className='timeline-description'>{description}</div>
										</div>
									</motion.div>
								))}
							</motion.div>
						))}
					</div>
				</motion.div>
			</section>
			<div className='projects-section'>
				{projects.map((project) => (
					<motion.div
						key={project.id}
						className='project-card'
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5 }}
					>
						<h3>{project.name}</h3>
						<p>{project.description}</p>
						<a
							href={project.link}
							target='_blank'
							rel='noopener noreferrer'
						>
							View on GitHub
						</a>
					</motion.div>
				))}
			</div>
		</div>
	);
};
