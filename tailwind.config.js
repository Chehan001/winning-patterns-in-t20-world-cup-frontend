/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#646cff", // Example primary
                secondary: "#535bf2",
                dark: "#1a1a1a",
                light: "#ffffff",
            },
        },
    },
    plugins: [],
}
