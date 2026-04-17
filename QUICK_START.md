# Quick Start Guide

## Option 1: Docker (Recommended)

1. **Start the application with databases:**
   ```bash
   docker-compose up --build
   ```

2. **Test the API:**
   ```bash
   # In a new terminal
   node test-api.js
   ```

3. **Stop the application:**
   ```bash
   docker-compose down
   ```

## Option 2: Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start PostgreSQL and MongoDB locally** (or use Docker for databases only):
   ```bash
   # Start databases with Docker
   docker-compose up postgres mongo -d
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Start the API server:**
   ```bash
   npm run dev
   ```

5. **Test the API:**
   ```bash
   node test-api.js
   ```

## Testing Endpoints Manually

### Health Check
```bash
curl http://localhost:3000/health
```

### Register User
```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Create Task (replace TOKEN with JWT from login)
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"Test Task","description":"Test description","dueDate":"2024-12-31T23:59:59.000Z"}'
```

### Get All Tasks
```bash
curl -X GET http://localhost:3000/api/tasks \
  -H "Authorization: Bearer TOKEN"
```

## API Documentation

Full API documentation is available in `README.md` or visit:
```
http://localhost:3000/
```

## Troubleshooting

### Port Already in Use
```bash
# Check what's using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Database Connection Issues
```bash
# Check Docker containers
docker ps

# View logs
docker-compose logs postgres
docker-compose logs mongo
```

### Permission Issues
```bash
# Make test script executable
chmod +x test-api.js
```

## Development Tips

1. **Use nodemon for auto-restart** during development
2. **Check logs** in docker-compose for debugging
3. **Use environment variables** for configuration
4. **Test validation** by sending invalid data
5. **Monitor rate limiting** with repeated requests
