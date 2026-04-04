# InsureWise

**Get Your AI-Powered Health Insurance Quote in Minutes.**

InsureWise is a modern, premium health insurance platform designed to simplify the complex process of finding the right coverage. By leveraging advanced AI and a focus on user experience, InsureWise provides personalized, data-driven insurance recommendations for families and individuals.

---

## ✨ Key Features

- 🤖 **AI-Powered Recommendations**: Harness the power of Google Gemini AI to receive tailored insurance advice based on your specific health and lifestyle needs.
- 👨‍👩‍👧‍👦 **Family-First Quotes**: Seamlessly generate quotes for your entire family, with granular control over individual coverage options.
- 📊 **Interactive Plan Comparisons**: Compare multiple insurance plans side-by-side with clear, visual breakdowns of benefits and premiums.
- 📄 **Professional PDF Export**: Instantly generate and download professional quote summaries to share with family or keep for your records.
- 🎨 **Premium Modern UI**: Experience a fluid, responsive interface built with TailwindCSS 4 and brought to life with Framer Motion animations.
- 📈 **Data-Driven Insights**: Visualize your coverage and premium breakdowns with interactive charts powered by Recharts.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [TailwindCSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **AI Integration**: [Google Generative AI (Gemini)](https://ai.google.dev/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) + [Lucide Icons](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Documents**: [jsPDF](https://github.com/parallax/jsPDF) & [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- An API Key for [Google Gemini AI](https://aistudio.google.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd insure-wise
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add your Google Gemini API key:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Visit the app:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable React components (UI, Quote forms, Landing sections).
- `context/`: Application state management (e.g., QuoteContext).
- `lib/`: Utility functions and shared logic (e.g., Gemini AI client).
- `public/`: Static assets (images, icons).
- `types/`: Shared TypeScript interfaces and types.

---

## ⚖️ Disclaimer

*InsureWise is a demonstration application. No real insurance policies are issued, and quotes provided are for illustrative purposes only.*

---
© 2026 InsureWise. Built with ❤️ for better healthcare accessibility.
