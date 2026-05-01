import axios from 'axios';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { SectionTitle } from '../components/section-title.component';
import '../styles/projects.css';

interface Repository {
	id: number;
	name: string;
	description: string;
	url: string;
	stargazers_count: number;
	language: string;
	topics: string[];
}

export const ProjectsSection = () => {
	const [projects, setProjects] = useState<Repository[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchProjects = async () => {
			try {
				setLoading(true);
				const response = await axios.get(
					'https://api.github.com/users/johnndi/repos?sort=stars&per_page=12',
				);
				const filteredProjects = response.data
					.filter((repo: Repository) => !repo.name.includes('portfolio'))
					.slice(0, 6);
				setProjects(filteredProjects);
				setError(null);
			} catch (err) {
				console.error('Error fetching projects:', err);
				setError('Failed to load projects');
			} finally {
				setLoading(false);
			}
		};

		fetchProjects();
	}, []);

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
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.5,
			},
		},
	};

	return (
		<section
			className='projects-section'
			id='projects'
		>
			<div className='projects-container'>
				<SectionTitle
					title='Featured'
					subTitle='PROJECTS'
				/>

				{loading && (
					<div className='skeleton-grid'>
						{Array.from({ length: 6 }).map((_, index) => (
							<div
								key={index}
								className='skeleton-card'
							/>
						))}
					</div>
				)}

				{error && <div className='error-message'>{error}</div>}

				{!loading && !error && projects.length > 0 && (
					<motion.div
						className='projects-grid'
						variants={containerVariants}
						initial='hidden'
						whileInView='visible'
						viewport={{ once: true, amount: 0.3 }}
					>
						{projects.map((project) => (
							<motion.a
								key={project.id}
								href={project.url}
								target='_blank'
								rel='noopener noreferrer'
								className='project-card'
								variants={itemVariants}
								whileHover={{ y: -5 }}
							>
								<div className='project-header'>
									<FaGithub className='github-icon' />
									<span className='stars'>⭐ {project.stargazers_count}</span>
								</div>

								<h3 className='project-title'>{project.name}</h3>

								<p className='project-description'>
									{project.description || 'No description available'}
								</p>

								<div className='project-footer'>
									{project.language && (
										<span className='language-badge'>{project.language}</span>
									)}
									{project.topics && project.topics.length > 0 && (
										<div className='topics'>
											{project.topics.slice(0, 2).map((topic) => (
												<span
													key={topic}
													className='topic-tag'
												>
													{topic}
												</span>
											))}
										</div>
									)}
								</div>
							</motion.a>
						))}
					</motion.div>
				)}

				{!loading && projects.length === 0 && !error && (
					<div className='no-projects'>No projects found</div>
				)}
			</div>
		</section>
	);
};
