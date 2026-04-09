# Interactive Premium Wall Calendar

A highly functional, visually polished digital wall calendar built with React. This project emulates the aesthetic of a physical premium calendar while providing modern task management capabilities.

## 🚀 How to Run Locally

Follow these steps to get the project up and running on your machine:

1. **Clone the repository** (or download the source code):
   ```bash
   git clone <your-repository-link>
   cd Takeuforward
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Access the app**:
   Open your browser and navigate to `http://localhost:5173`.

---

## 🎨 Design Choices & Approach

### 1. Premium Aesthetics
- **Glassmorphism**: Used backdrop filters and semi-transparent backgrounds to create a modern "frosted glass" look that feels premium and sleek.
- **Dynamic Themes**: Implemented a robust Dark/Light mode toggle that transitions smoothly, using a curated slate and sky-blue color palette.
- **Micro-Animations**: Leveraged `Framer Motion` for layout transitions, month switching, and task interactions to make the app feel "alive."

### 2. User-Centric Task Flow
- **Inline Task Bar**: The "Add Task" bar is placed directly within the task list. It shifts dynamically as tasks are added or removed, ensuring the user's focus stays on their current items rather than jumping to a fixed point on the screen.
- **Categorization**: Tasks include color markers (blue, red, green, etc.) for quick visual organization.

### 3. Smart Calendar Logic
- **Range Selection**: Implemented a "Start" and "End" date selection flow that is intuitive and prevents logical errors (e.g., end date cannot be before start date).
- **Year-Aware Navigation**: The calendar uses `date-fns` for all calculations, ensuring perfect accuracy across different years, including leap years.
- **Persistent Storage**: Uses `localStorage` to ensure your tasks and theme preferences remain saved even after a page refresh.

---

## 🛠️ Technology Stack
- **Framework**: React.js (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Date Utilities**: date-fns
