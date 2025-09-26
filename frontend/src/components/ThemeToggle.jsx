import { useEffect, useState } from 'react';

export default function ThemeToggle() {
	const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
	useEffect(() => {
		if (dark) document.documentElement.classList.add('dark');
		else document.documentElement.classList.remove('dark');
	}, [dark]);
	return (
		<button className="btn-outline text-sm" onClick={() => setDark((d) => !d)}>
			{dark ? 'Light' : 'Dark'}
		</button>
	);
}
