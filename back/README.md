# Job Mail Agent Backend

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the backend directory with the following variables:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/jobmail

# Server Configuration
PORT=5000

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Email Configuration (Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here
```

### 3. Gmail App Password Setup
For Gmail authentication, you need to use an App Password:

1. Enable 2-factor authentication on your Google account
2. Go to Google Account settings > Security > App passwords
3. Generate a new app password for "Mail"
4. Use this app password in the EMAIL_PASS variable

### 4. Run the Server
```bash
node app.js
```

## API Endpoints

- `GET /api/test` - Test endpoint
- `POST /api/send` - Send job application email with CV

## Features Fixed

✅ Added proper error handling for MongoDB connection
✅ Created uploads directory automatically
✅ Added error handling middleware
✅ Improved console logging
✅ Added fallback MongoDB URI
✅ Added proper server startup messages 