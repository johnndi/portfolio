import { BiNetworkChart } from 'react-icons/bi';
import { DiDocker, DiMsqlServer, DiPostgresql } from 'react-icons/di';
import { FaNodeJs, FaReact } from 'react-icons/fa';
import {
	SiExpress,
	SiFigma,
	SiMysql,
	SiTailwindcss,
	SiWireshark,
} from 'react-icons/si';

import { GlowBox } from '../components/glow-box';
import { SectionTitle } from '../components/section-title.component';

const techs = [
	{
		heading: 'Core Stack I Work With',
		items: [
			{
				title: 'React JS',
				icon: <FaReact color='rgb(97, 219, 251)' />,
				color: 'rgb(97, 219, 251, 0.6)',
			},
			{
				title: 'Node JS',
				icon: <FaNodeJs color='rgb(104, 160, 99)' />,
				color: 'rgb(104, 160, 99)',
			},

			{
				title: 'Express JS',
				icon: <SiExpress color='rgba(255, 255, 255)' />,
				color: 'rgba(255, 255, 255, 0.4)',
			},
		],
	},
	{
		heading: 'UI & Styling',
		items: [
			{
				title: 'figma',
				icon: <SiFigma color='rgb(0, 127, 255)' />,
				color: 'rgb(0, 127, 255, 0.6)',
			},

			{
				title: 'Tailwind CSS',
				icon: <SiTailwindcss color='rgb(6, 182, 212)' />,
				color: 'rgb(6, 182, 212, 0.7)',
			},
			{
				title: 'dokcer',
				icon: <DiDocker color='rgba(255, 255, 255)' />,
				color: 'rgba(255, 255, 255, 0.4)',
			},
			// Optionally add ShadCn here
		],
	},
	{
		heading: 'Databases I Use',
		items: [
			{
				title: 'MsSQL',
				icon: <DiMsqlServer color='rgb(230, 50, 42)' />,
				color: 'rgb(241, 83, 75, 0.5)',
			},
			{
				title: 'postgreDB',
				icon: <DiPostgresql color='rgb(0, 237, 100)' />,
				color: 'rgb(0, 237, 100, 0.7)',
			},
			{
				title: 'MySQL',
				icon: <SiMysql color='rgb(0, 122, 158)' />,
				color: 'rgb(0, 122, 158, 0.75)',
			},
		],
	},
	{
		heading: 'Networking & Infrastructure',
		items: [
			{
				title: 'Packet Analysis',
				icon: <SiWireshark color='rgb(0, 153, 204)' />,
				color: 'rgb(0, 153, 204, 0.6)',
			},
			{
				title: 'Network Admin',
				icon: <BiNetworkChart color='rgb(100, 200, 255)' />,
				color: 'rgb(100, 200, 255, 0.6)',
			},
			{
				title: 'IT Support',
				icon: <div style={{ fontSize: '24px' }}>🔧</div>,
				color: 'rgb(255, 180, 100, 0.6)',
			},
		],
	},
];

export const TechStack = () => {
	return (
		<section
			className='tech-stack'
			id='tech-stack'
		>
			<div className='tech-grid'>
				{techs.map((tech, index) => (
					<div key={index}>
						<p>{tech.heading}</p>
						<div className='tech-row'>
							{tech.items.map((item, index) => (
								<GlowBox
									key={index}
									icon={item.icon}
									color={item.color}
									title={item.title}
								/>
							))}
						</div>
					</div>
				))}
			</div>
			<div>
				<SectionTitle
					title='Tech'
					subTitle='SET'
				/>
			</div>
		</section>
	);
};
