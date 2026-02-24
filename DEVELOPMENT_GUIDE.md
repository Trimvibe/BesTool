# BesTool Development Guide

Welcome to the **BesTool** source code! This guide explains the project structure and how to make changes or add new features in the future.

## 📁 Project Structure

BesTool is built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**.

### 🌟 Core Files
| File Path | Description |
| :--- | :--- |
| [`src/app/page.tsx`](file:///d:/bestool/src/app/page.tsx) | The **Landing Page**. Contains the Hero section, the Tools grid, and the Features section. |
| [`src/app/layout.tsx`](file:///d:/bestool/src/app/layout.tsx) | The **Global Layout**. Contains the Header (logo/navigation) and Footer. |
| [`src/app/globals.css`](file:///d:/bestool/src/app/globals.css) | **Global Styles**. Defines the background effects, design tokens (colors), and glassmorphism utilities. |

### 🛠️ Tool Pages
Each tool has its own folder in `src/app/`:
- **PDF Tools**: `pdf-merger`, `pdf-splitter`, `pdf-compressor`.
- **Image Tools**: `image-converter`, `png-to-svg`.
- **Document Tools**: `xlsx-to-csv`.

### 🧩 Shared Components
- [`src/components/ToolCard.tsx`](file:///d:/bestool/src/components/ToolCard.tsx): The centered card used on the home page.
- [`src/components/Dropzone.tsx`](file:///d:/bestool/src/components/Dropzone.tsx): The file upload area used in every tool page.

---

## 🎨 How to Change Styles (CSS)

### 1. Global Themes & Colors
If you want to change the primary colors, background blobs, or the "Glass" effect, edit **[`src/app/globals.css`](file:///d:/bestool/src/app/globals.css)**.
- Look for CSS variables like `--foreground` and `--background`.
- Look for the `.glass` class for blur/transparency settings.

### 2. Component Layouts
We use **Tailwind CSS**. Most styling is done directly in the `.tsx` files using class names.
- **Example**: To change the spacing or centering of a section, look for standard Tailwind classes like `max-w-7xl`, `mx-auto`, `items-center`, `justify-center`, and `py-20`.

---

## 🚀 How to Add a New Tool

1. **Create a Folder**: Make a new folder in `src/app/` (e.g., `src/app/my-new-tool/`).
2. **Add page.tsx**: Create a `page.tsx` file inside that folder. You can copy the structure from `pdf-merger`.
3. **Register the Tool**: Open **[`src/app/page.tsx`](file:///d:/bestool/src/app/page.tsx)** and add a new `<ToolCard />` component to the appropriate section.
4. **Icons**: Use [Lucide React](https://lucide.dev/icons/) for consistent icons.

---

## 🧠 Logic & Utilities
- **Helper Functions**: Complex logic (like PDF manipulation) is stored in **[`src/lib/`](file:///d:/bestool/src/lib/)**.
- **Privacy**: Remember that all processing should happen on the **client-side** (browser). Avoid adding server-side APIs unless absolutely necessary for privacy.

---

## 🔧 Building for Production
To create a fast, optimized version of the app:
```bash
npm run build
```
This will generate the `.next` folder ready for deployment.
