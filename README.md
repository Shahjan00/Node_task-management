# Task Management API

A secure, data-driven RESTful API for task management with authentication and dual database integration (PostgreSQL for users, MongoDB for tasks).

## Features

- **User Management**: Registration, login, and profile retrieval with JWT authentication
- **Task Management**: CRUD operations with user-specific task isolation
- **Dual Database**: PostgreSQL for user data, MongoDB for task data
- **Security**: Password hashing, JWT authentication, rate limiting, input validation
- **Error Handling**: Comprehensive global error handling
- **Docker Support**: Complete containerization with docker-compose

## Tech Stack

- **Backend**: Node.js, Express.js
- **Databases**: PostgreSQL (users), MongoDB (tasks)
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcrypt.js, helmet, CORS, rate limiting
- **Validation**: Joi
- **Development**: nodemon, Docker

## Project Structure

```
task-management-api/
|-- src/
|   |-- config/
|   |   `-- database.js          # Database connections
|   |-- controllers/
|   |   |-- userController.js   # User logic
|   |   `-- taskController.js   # Task logic
|   |-- middleware/
|   |   |-- auth.js              # Authentication middleware
|   |   `-- errorHandler.js      # Global error handling
|   |-- models/
|   |   |-- User.js              # PostgreSQL user model
|   |   `-- Task.js              # MongoDB task model
|   |-- routes/
|   |   |-- userRoutes.js        # User endpoints
|   |   `-- taskRoutes.js        # Task endpoints
|   |-- utils/
|   |   |-- jwt.js               # JWT utilities
|   |   `-- validation.js        # Input validation schemas
|   `-- server.js                # Main server file
|-- init-scripts/
|   `-- init-postgres.sql        # PostgreSQL initialization
|-- .env.example                 # Environment variables template
|-- .gitignore                   # Git ignore file
|-- docker-compose.yml           # Docker orchestration
|-- Dockerfile                   # Docker image configuration
|-- package.json                 # Dependencies and scripts
`-- README.md                    # This file
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v15 or higher)
- MongoDB (v6 or higher)
- Docker and Docker Compose (optional, for containerized setup)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-management-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your database credentials:
   ```env
   # Server Configuration
   PORT=3000
   NODE_ENV=development

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRES_IN=7d

   # PostgreSQL Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=task_management
   DB_USER=postgres
   DB_PASSWORD=your-postgres-password

   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/task_management
   ```

4. **Set up databases**
   
   **PostgreSQL:**
   ```sql
   CREATE DATABASE task_management;
   ```
   
   **MongoDB:** (No setup required - database created automatically)

5. **Start the application**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

### Docker Setup

1. **Using Docker Compose (Recommended)**
   ```bash
   docker-compose up --build
   ```
   This will start:
   - API server on port 3000
   - PostgreSQL on port 5432
   - MongoDB on port 27017

2. **Stop containers**
   ```bash
   docker-compose down
   ```

3. **View logs**
   ```bash
   docker-compose logs -f api
   ```

## API Documentation

### Base URL
```
http://localhost:3000
```

### Health Check
```http
GET /health
```

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "environment": "development"
}
```

### User Endpoints

#### Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "createdAt": "2024-01-01T12:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login User
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "createdAt": "2024-01-01T12:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Get User Profile
```http
GET /api/users/profile
Authorization: Bearer <jwt-token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  }
}
```

### Task Endpoints

All task endpoints require JWT authentication.

#### Create Task
```http
POST /api/tasks
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive API documentation",
  "dueDate": "2024-01-15T23:59:59.000Z",
  "status": "pending"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "task": {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Complete project documentation",
      "description": "Write comprehensive API documentation",
      "dueDate": "2024-01-15T23:59:59.000Z",
      "status": "pending",
      "userId": 1,
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  }
}
```

#### Get All Tasks
```http
GET /api/tasks
Authorization: Bearer <jwt-token>
```

**Optional Query Parameters:**
- `status`: Filter by status (`pending` or `completed`)

```http
GET /api/tasks?status=pending
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "tasks": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Complete project documentation",
        "description": "Write comprehensive API documentation",
        "dueDate": "2024-01-15T23:59:59.000Z",
        "status": "pending",
        "userId": 1,
        "createdAt": "2024-01-01T12:00:00.000Z",
        "updatedAt": "2024-01-01T12:00:00.000Z"
      }
    ],
    "count": 1
  }
}
```

#### Get Single Task
```http
GET /api/tasks/:id
Authorization: Bearer <jwt-token>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "task": {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Complete project documentation",
      "description": "Write comprehensive API documentation",
      "dueDate": "2024-01-15T23:59:59.000Z",
      "status": "pending",
      "userId": 1,
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  }
}
```

#### Update Task
```http
PATCH /api/tasks/:id
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "status": "completed",
  "description": "Updated description"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "task": {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Complete project documentation",
      "description": "Updated description",
      "dueDate": "2024-01-15T23:59:59.000Z",
      "status": "completed",
      "userId": 1,
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:30:00.000Z"
    }
  }
}
```

#### Delete Task
```http
DELETE /api/tasks/:id
Authorization: Bearer <jwt-token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

## Error Responses

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address"
    }
  ]
}
```

### Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (access denied)
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- **Password Hashing**: Uses bcrypt.js with 12 salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Comprehensive validation using Joi
- **CORS Protection**: Configurable CORS policies
- **Helmet**: Security headers middleware
- **Environment Variables**: Secure configuration management

## Design Decisions

### Dual Database Architecture

- **PostgreSQL for Users**: Chosen for its ACID compliance and reliability for user authentication data
- **MongoDB for Tasks**: Selected for flexibility with task data and efficient document storage
- **Separation of Concerns**: Clear separation between user management and task management

### Authentication Strategy

- **JWT Tokens**: Stateless authentication suitable for REST APIs
- **Bearer Token Standard**: Industry-standard authentication header format
- **Token Expiration**: 7-day default expiration for balance between security and usability

### API Design

- **RESTful Principles**: Following REST conventions for HTTP methods and status codes
- **Consistent Responses**: Standardized success and error response formats
- **Partial Updates**: Support for PATCH operations for partial task updates
- **User Isolation**: Tasks are strictly isolated by user ID for data security

## Testing

### Manual Testing with Postman

1. Import the following collection or create requests manually:

**Collection Variables:**
- `baseUrl`: `http://localhost:3000`
- `userToken`: (will be set after login)

**Test Sequence:**
1. Register a new user
2. Login to get JWT token
3. Create tasks
4. List tasks
5. Update a task
6. Delete a task
7. Test unauthorized access (try accessing another user's tasks)

### Example Test Scenarios

```bash
# Health check
curl http://localhost:3000/health

# Register user
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Create task (replace TOKEN with actual JWT)
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"Test Task","description":"Test description","dueDate":"2024-12-31T23:59:59.000Z"}'
```

## Deployment

### Production Considerations

1. **Environment Variables**: Ensure all sensitive data is in environment variables
2. **Database Security**: Use strong passwords and restrict database access
3. **HTTPS**: Use HTTPS in production with SSL certificates
4. **Rate Limiting**: Adjust rate limits based on expected traffic
5. **Monitoring**: Implement logging and monitoring
6. **Backup Strategy**: Regular database backups

### Docker Production Deployment

```bash
# Build and run with production configuration
docker-compose -f docker-compose.yml up -d

# Scale the API if needed
docker-compose up -d --scale api=3
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request


## Support

For issues and questions, please create an issue in the repository or contact the development team.

---

**Note**: This API is designed for demonstration purposes. In a production environment, additional security measures, monitoring, and optimization would be recommended.
