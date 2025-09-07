

import { motion } from 'framer-motion'




export default function SVG_DarkMode({
	is__darkmode, 
}) {
	return <>
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
			<motion.path
				fill='black'
				initial={false}
				animate={{
					d: is__darkmode
						? "M 60 1 A 47 47 0 1 0 99 40 A 25 25 0 0 1 60 1 Z" 
						: "M 60 1 A 47 47 0 1 0 99 40 A 47 47 0 0 0 60 1 Z" 
				}}
				transition={{
					duration: .2, 
					ease: 'linear', 
				}}
			/>
		</svg>
	</>
}
