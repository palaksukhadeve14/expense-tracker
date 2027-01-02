# Expense Tracker

After building apps like doculens-ai and NextFrame(build during a hackathon) , I realized one thing that I need to clear my basics +.
So this was built to learn and understand the concepts more clearly

A responsive personal expense tracker built with **React and Vite** to help users manage their income and expenses, monitor their balance, and keep track of their transactions.

The application provides a simple dashboard with transaction management, search, category filtering, and persistent data storage using the browser's LocalStorage.

## Features

- **Add Transactions:** Record income and expenses with a title, amount, category, and date.
- **Edit Transactions:** Update existing transaction details.
- **Delete Transactions:** Remove transactions when they are no longer needed.
- **Financial Summary:** View total income, total expenses, and current balance.
- **Search Transactions:** Find transactions using their titles.
- **Category Filtering:** Filter transactions by category.
- **Form Validation:** Prevent incomplete or invalid transaction submissions.
- **LocalStorage Persistence:** Automatically save transactions in the browser so they remain available after refreshing the page.
- **Responsive UI:** Dark-themed interface designed to work across different screen sizes.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| JavaScript | Application logic and functionality |
| Vite | Development server and build tool |
| Tailwind CSS | Styling and responsive design |
| Lucide React | Icons |
| LocalStorage | Client-side data persistence |

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Summary.jsx
│   ├── SummaryCard.jsx
│   ├── TransactionForm.jsx
│   ├── TransactionFilters.jsx
│   ├── TransactionList.jsx
│   └── TransactionItem.jsx
├── pages/
│   └── Dashboard.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/palaksukhadeve14/expense-tracker.git
```

### 2. Navigate to the project directory

```bash
cd expense-tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## How It Works

- Transactions are managed through React state.
- The Dashboard maintains the transaction data and passes it to child components through props.
- Financial summaries are calculated from the transaction data.
- Search and category filters work together to display matching transactions.
- A React effect synchronizes transaction changes with LocalStorage.

## Learning Outcomes

This project helped me practice and strengthen:

- React components, props, and state management.
- React Hooks (`useState` and `useEffect`).
- Controlled forms and event handling.
- JavaScript array methods such as `map()`, `filter()`, and `reduce()`.
- Object destructuring and spread syntax.
- Conditional rendering and component composition.
- Browser LocalStorage and JSON operations.
- Responsive UI development using Tailwind CSS.

## Future Improvements

- Monthly expense tracking and analytics.
- Data visualization through charts.
- Budget management.
- Backend integration and database storage.

---

**Built with React, JavaScript, and Tailwind CSS.**
