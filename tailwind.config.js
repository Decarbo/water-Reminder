/** @type {import('tailwindcss').Config} */
module.exports = {
	// NOTE: Ensure these paths cover EVERY file where you use className
	content: ['./App.{js,jsx,ts,tsx}', './app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
	presets: [require('nativewind/preset')],
	theme: {
		extend: {},
	},
	plugins: [],
};
