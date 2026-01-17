/** @type {import('tailwindcss').Config} */
module.exports = {
    theme: {
        extend: {
            colors: {
                primary: "#1E40AF", // blue
                secondary: "#10B981", // green
                surface: "#FFFFFF",
                muted: "#64748B",  // slate-500
                border: "#E5E7EB", // gray-200
                success: "#16A34A",
                error: "#DC2626", // red-600
                neutral: {
                    50: "#F9FAFB",
                    100: "#F3F4F6",
                    200: "#E5E7EB",
                    300: "#D1D5DB",
                    400: "#9CA3AF",
                    500: "#6B7280",
                    600: "#4B5563",
                    700: "#374151",
                    800: "#1F2937",
                    900: "#111827",
                },
            },
        },
    },
    plugins: [],
};
