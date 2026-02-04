/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#4F46E5', // Indigo-600
                    hover: '#4338CA', // Indigo-700
                    light: '#6366F1', // Indigo-500
                },
                success: '#10B981', // Emerald-500
                warning: '#F59E0B', // Amber-500
                danger: '#EF4444', // Red-500
                dark: '#1F2937', // Gray-800
                light: '#F3F4F6', // Gray-100
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
