# 📋 Routine Manager

A modern task management web application that helps you track your daily tasks with MongoDB integration. The app automatically marks tasks as incomplete if they're not finished by their due date and provides visual statistics and graphs.

## ✨ Features

- ✅ Add tasks for any date
- ✔️ Mark tasks as done/undone
- 📅 Automatic task status updates (tasks become "undone" if not completed by their date)
- 📊 Visual statistics dashboard
- 📈 Interactive charts showing completion rates
- 💾 MongoDB database integration
- 🎨 Modern, responsive design

## 📁 Project Structure

```
routine_manager/
├── index.html      # Main HTML file
├── style.css       # Styling
├── app.js          # Frontend JavaScript
├── server.js       # Backend Node.js server
├── config.js       # MongoDB configuration
├── package.json    # Node.js dependencies
└── README.md       # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Choose one option:
  - **Option A**: MongoDB Atlas (Cloud - FREE) - [Sign up here](https://www.mongodb.com/cloud/atlas)
  - **Option B**: Local MongoDB installation - [Download here](https://www.mongodb.com/try/download/community)

### Installation Steps

#### 1. Install Dependencies

Open PowerShell in the project directory and run:

```powershell
npm install
```

This will install:
- Express.js (web server)
- Mongoose (MongoDB driver)
- CORS (for API requests)

#### 2. Configure MongoDB Connection

Open `config.js` and update the `MONGODB_URI` with your MongoDB connection string.

**For Local MongoDB:**
```javascript
MONGODB_URI: 'mongodb://localhost:27017/routine_manager'
```

**For MongoDB Atlas (Cloud):**
```javascript
MONGODB_URI: 'mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/routine_manager?retryWrites=true&w=majority'
```

#### 3. Start the Server

```powershell
npm start
```

Or for development with auto-restart:
```powershell
npm run dev
```

You should see:
```
✅ Connected to MongoDB successfully!
🚀 Server is running on http://localhost:3000
```

#### 4. Open the Application

Open your web browser and navigate to:
```
http://localhost:3000
```

## 🔗 How to Connect MongoDB

### Option 1: MongoDB Atlas (Cloud - Recommended for Beginners)

1. **Create Free Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Click "Try Free" and create an account

2. **Create a Cluster**
   - Choose the FREE tier (M0 Sandbox)
   - Select a cloud provider and region close to you
   - Click "Create Cluster" (takes 3-5 minutes)

3. **Create Database User**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter username and password (save these!)
   - Grant "Read and write to any database" privileges
   - Click "Add User"

4. **Whitelist Your IP**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Clusters" and click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

6. **Update config.js**
   - Open `config.js`
   - Replace `<username>` with your database username
   - Replace `<password>` with your database password
   - Add `/routine_manager` before the `?` to specify the database name
   
   Example:
   ```javascript
   MONGODB_URI: 'mongodb+srv://myuser:mypass123@cluster0.ab1cd.mongodb.net/routine_manager?retryWrites=true&w=majority'
   ```

### Option 2: Local MongoDB

1. **Install MongoDB**
   - Download from https://www.mongodb.com/try/download/community
   - Run the installer with default settings

2. **Start MongoDB Service**
   
   On Windows (PowerShell as Administrator):
   ```powershell
   net start MongoDB
   ```

3. **Update config.js**
   ```javascript
   MONGODB_URI: 'mongodb://localhost:27017/routine_manager'
   ```

## 🎯 How to Use the Application

1. **Add Tasks**
   - Select a date
   - Enter task description
   - Click "Add Task"

2. **Manage Tasks**
   - Click "✓ Done" to mark a task as completed
   - Click "↩️ Undo" to mark it as incomplete
   - Click "🗑️ Delete" to remove a task

3. **Filter Tasks**
   - Use the date filter to view tasks for a specific day
   - Click "Show All" to see all tasks

4. **View Statistics**
   - See total, completed, and incomplete tasks
   - View completion rate percentage
   - Check the pie chart for task distribution
   - See daily completion trends in the bar chart

## 🔄 Task Status Logic

- **Pending**: Task is not yet completed and due date hasn't passed
- **Done**: Task is marked as completed
- **Undone**: Task was not completed by its due date (automatically updated)

## 🛠️ Troubleshooting

### Server won't start
- Make sure Node.js is installed: `node --version`
- Ensure all dependencies are installed: `npm install`
- Check if port 3000 is available

### Can't connect to MongoDB
- Verify your connection string in `config.js`
- For Atlas: Check IP whitelist and user credentials
- For local: Ensure MongoDB service is running

### Tasks not loading
- Open browser console (F12) to check for errors
- Verify server is running on http://localhost:3000
- Check that MongoDB is connected (server console shows "✅ Connected to MongoDB")

## 📝 API Endpoints

The application provides the following REST API endpoints:

- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/date/:date` - Get tasks for specific date
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/stats` - Get statistics

## 🔒 Security Notes

- **Never commit passwords** to version control
- For production, use environment variables for sensitive data
- Keep your MongoDB credentials secure
- Update IP whitelist rules appropriately for production

## 💡 Tips

- Use MongoDB Atlas free tier for easy cloud hosting
- The database persists your data across sessions
- Tasks automatically update their status daily
- Charts update in real-time as you add/complete tasks

## 🤝 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Check the server console for error messages
4. Check browser console (F12) for frontend errors

---

Enjoy tracking your tasks! 🎉
