// MongoDB Configuration
// Replace the MONGODB_URI with your actual MongoDB connection string

module.exports = {
    // MongoDB Connection String
    // Format: mongodb://username:password@host:port/database
    // For MongoDB Atlas (cloud): mongodb+srv://username:password@cluster.mongodb.net/database
    // For local MongoDB: mongodb://localhost:27017/routine_manager
    
    MONGODB_URI: 'mongodb+srv://ghosharghya247_db_user:x3bZpSAmW2bGI1H4@mycluster.bloghgm.mongodb.net/?appName=myCluster',
    
    // Server Port
    PORT: 3000
};

/* 
IMPORTANT: How to set up your MongoDB connection:

OPTION 1 - Local MongoDB:
--------------------------
1. Install MongoDB on your computer
2. Start MongoDB service
3. Use: mongodb://localhost:27017/routine_manager

OPTION 2 - MongoDB Atlas (Cloud - FREE):
----------------------------------------
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (FREE tier available)
4. Click "Connect" on your cluster
5. Choose "Connect your application"
6. Copy the connection string
7. Replace <password> with your database user password
8. Replace the MONGODB_URI above with your connection string

Example MongoDB Atlas connection string:
mongodb+srv://myusername:mypassword@cluster0.xxxxx.mongodb.net/routine_manager?retryWrites=true&w=majority

IMPORTANT NOTES:
- Never commit your password to version control
- Keep this file secure and private
- For production, use environment variables instead
*/
