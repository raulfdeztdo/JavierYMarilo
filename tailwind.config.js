/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{vue,js,ts,jsx,tsx}'
    ],
    theme: {
        extend: {
            fontFamily: {
                aniyah: ['Aniyah', 'sans-serif'],
                forum: ['Forum', 'sans-serif'],
            },
        },
    },
    plugins: [],
};