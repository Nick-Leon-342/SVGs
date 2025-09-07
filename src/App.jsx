

import { useState } from 'react'
import './App.scss'

import Darkmode from './svgs/darkmode.svg?react'
import SVG_DarkMode from './svg-components/darkmode.svg'





export default function App() {

	const [ is__darkmode, setIs__darkmode ] = useState(false)

	return <>
		<div className='app'>
			<button
				className='app__svg_darkmode'
				onClick={() => setIs__darkmode(prev => !prev)}
			>
				<SVG_DarkMode
					is__darkmode={is__darkmode}
				/>
			</button>

			<p>{is__darkmode ? 'DarkMode' : 'LightMode'}</p>
		</div>
	</>
}
