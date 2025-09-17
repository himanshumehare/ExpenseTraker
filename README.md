# Expense Tracker Backend

A robust Node.js/Express backend API for managing personal expenses with MongoDB integration.

## Features

- ✅ RESTful API endpoints for expense management
- ✅ MongoDB database integration with Mongoose
- ✅ Input validation and error handling
- ✅ Security middleware (Helmet, CORS, Rate Limiting)
- ✅ Expense categorization and filtering
- ✅ Summary statistics by category
- ✅ Professional error handling and logging

## API Endpoints

### Expenses
- `GET /api/expenses` - Fetch all expenses (with optional filtering)
- `POST /api/expenses` - Add a new expense
- `DELETE /api/expenses/:id` - Delete an expense
- `GET /api/expenses/summary` - Get expense summary by category
- `GET /api/expenses/categories` - Get available categories

### Health Check
- `GET /health` - API health status

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd expense-tracker-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   MONGODB_URI=mongodb://localhost:27017/expense-tracker
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Usage Examples

### Add a new expense
```bash
curl -X POST http://localhost:5000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Coffee",
    "amount": 4.50,
    "category": "Food",
    "description": "Morning coffee"
  }'
```

### Get all expenses
```bash
curl http://localhost:5000/api/expenses
```

### Get expenses by category
```bash
curl "http://localhost:5000/api/expenses?category=Food"
```

### Get expense summary
```bash
curl http://localhost:5000/api/expenses/summary
```

### Delete an expense
```bash
curl -X DELETE http://localhost:5000/api/expenses/EXPENSE_ID
```

## Data Models

### Expense
```javascript
{
  _id: ObjectId,
  title: String (required, max 100 chars),
  amount: Number (required, min 0.01, max 999999.99),
  category: String (required, enum),
  date: Date (required, default: now),
  description: String (optional, max 500 chars),
  createdAt: Date,
  updatedAt: Date
}
```

### Categories
- Food
- Transportation
- Entertainment
- Shopping
- Healthcare
- Education
- Utilities
- Other

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/expense-tracker` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:3000` |

## Deployment

### Using Render (Recommended)

1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables in Render dashboard
6. Deploy!

### Using Heroku

1. Install Heroku CLI
2. Login to Heroku: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables: `heroku config:set MONGODB_URI=your_mongodb_uri`
5. Deploy: `git push heroku main`

### MongoDB Atlas Setup

1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Create database user
4. Whitelist your IP address
5. Get connection string and update `MONGODB_URI`

## Development

### Project Structure
```
backend/
├── config/
│   └── database.js          # Database connection
├── middleware/
│   └── errorHandler.js      # Error handling middleware
├── models/
│   └── Expense.js           # Expense model
├── routes/
│   └── expenses.js          # Expense routes
├── .env                     # Environment variables
├── .gitignore
├── package.json
├── README.md
└── server.js                # Main server file
```

### Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (to be implemented)

## Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: API request limiting
- **Input Validation**: Request data validation
- **Error Handling**: Secure error responses

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - see LICENSE file for details
