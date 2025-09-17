<<<<<<< HEAD
# ExpenseTraker
=======
# Expense Tracker Frontend

A modern, responsive React frontend for the Expense Tracker application built with TailwindCSS and featuring beautiful charts and intuitive user experience.

## Features

- ✅ **Modern React 18** with hooks and context API
- ✅ **Responsive Design** with TailwindCSS
- ✅ **Interactive Charts** using Recharts library
- ✅ **Form Validation** with React Hook Form
- ✅ **Toast Notifications** for user feedback
- ✅ **Search & Filtering** capabilities
- ✅ **Mobile-First** responsive design
- ✅ **Professional UI/UX** with smooth animations

## Components

### Core Components
- **Header** - Navigation and add expense button
- **ExpenseForm** - Add new expenses with validation
- **ExpenseList** - Display and manage expenses
- **ExpenseSummary** - Charts and spending analytics
- **DeleteConfirmDialog** - Confirmation for deletions

### Features
- **Add Expenses** - Form with validation and error handling
- **View Expenses** - Table and card views for different screen sizes
- **Delete Expenses** - With confirmation dialog
- **Search & Filter** - By category, date range, and text search
- **Charts** - Pie chart and bar chart for spending visualization
- **Summary Statistics** - Total spent, count, and averages

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Backend API running (see backend README)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd expense-tracker-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

The application will open at `http://localhost:3000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
frontend/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── ExpenseForm.js
│   │   ├── ExpenseList.js
│   │   ├── ExpenseSummary.js
│   │   └── DeleteConfirmDialog.js
│   ├── context/
│   │   └── ExpenseContext.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Technologies Used

- **React 18** - Frontend framework
- **TailwindCSS** - Utility-first CSS framework
- **React Hook Form** - Form handling and validation
- **Recharts** - Chart library for data visualization
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Toast notifications
- **Lucide React** - Icon library
- **Date-fns** - Date utility library

## API Integration

The frontend communicates with the backend API through the `api.js` service:

- **GET /api/expenses** - Fetch all expenses
- **POST /api/expenses** - Add new expense
- **DELETE /api/expenses/:id** - Delete expense
- **GET /api/expenses/summary** - Get spending summary
- **GET /api/expenses/categories** - Get available categories

## State Management

The application uses React Context API for state management:

- **ExpenseContext** - Manages expenses, summary, filters, and loading states
- **Global state** - Expenses, categories, summary data, filters
- **Actions** - Add, delete, filter, and refresh data

## Styling

- **TailwindCSS** for utility-first styling
- **Custom components** with consistent design system
- **Responsive design** for mobile, tablet, and desktop
- **Dark/light theme** support (ready for implementation)
- **Smooth animations** and transitions

## Features in Detail

### Expense Management
- Add expenses with title, amount, category, date, and description
- Form validation with real-time feedback
- Delete expenses with confirmation dialog
- Search expenses by title, category, or description

### Filtering & Sorting
- Filter by category (Food, Transportation, etc.)
- Filter by date range
- Sort by title, amount, category, or date
- Combine multiple filters

### Data Visualization
- **Pie Chart** - Spending distribution by category
- **Bar Chart** - Amount spent per category
- **Summary Cards** - Total spent, count, and averages
- **Category Details** - Detailed breakdown with percentages

### User Experience
- **Toast Notifications** - Success and error messages
- **Loading States** - Skeleton loaders and spinners
- **Responsive Design** - Works on all screen sizes
- **Smooth Animations** - Fade-in and slide animations
- **Professional UI** - Clean, modern interface

## Deployment

### Using Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Login: `vercel login`
3. Deploy: `vercel`
4. Set environment variables in Vercel dashboard

### Using Netlify

1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify
3. Set environment variables in Netlify dashboard

### Environment Variables

Set these in your hosting platform:

```env
REACT_APP_API_URL=https://your-backend-url.com/api
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - see LICENSE file for details
>>>>>>> b4099f9 (Frontend)
