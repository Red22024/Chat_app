/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'telegram-bg': '#F0F2F5',
        'telegram-user': '#DCF8C6',
        'telegram-interlocutor': '#FFFFFF',
        'telegram-text': '#303030',
        'telegram-time': '#667781',
        'telegram-border': '#E9EDEF',
        'telegram-input': '#F0F2F5',
        'telegram-send': '#0088CC',
      },
      fontFamily: {
        'sans': ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'message': '0 1px 0.5px rgba(11, 20, 26, 0.13)',
        'input': '0 2px 5px rgba(11, 20, 26, 0.05)',
      },
      borderRadius: {
        'message-user': '7.5px 0 7.5px 7.5px',
        'message-interlocutor': '0 7.5px 7.5px 7.5px',
      }
    },
  },
  plugins: [],
}