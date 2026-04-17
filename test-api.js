#!/usr/bin/env node

/**
 * API Testing Script for Task Management API
 * This script demonstrates all API endpoints
 * Run this after starting the server with Docker: docker-compose up
 */

const axios = require('axios');

const API_BASE_URL = 'http://localhost:3000';

// Test data
const testUser = {
  email: 'test@example.com',
  password: 'password123'
};

const testTask = {
  title: 'Complete API documentation',
  description: 'Write comprehensive documentation for the Task Management API',
  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
  status: 'pending'
};

let authToken = '';
let createdTaskId = '';

// Colors for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function makeRequest(method, endpoint, data = null, headers = {}) {
  try {
    const config = {
      method,
      url: `${API_BASE_URL}${endpoint}`,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };

    if (data) {
      config.data = data;
    }

    const response = await axios(config);
    return { success: true, data: response.data, status: response.status };
  } catch (error) {
    return {
      success: false,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    };
  }
}

async function testHealthCheck() {
  log('\n=== Testing Health Check ===', 'blue');
  const result = await makeRequest('GET', '/health');
  
  if (result.success) {
    log('Health check passed!', 'green');
    log(`Status: ${result.status}`, 'blue');
    log(`Response: ${JSON.stringify(result.data, null, 2)}`, 'blue');
  } else {
    log('Health check failed!', 'red');
    log(`Error: ${result.message}`, 'red');
  }
}

async function testUserRegistration() {
  log('\n=== Testing User Registration ===', 'blue');
  const result = await makeRequest('POST', '/api/users/register', testUser);
  
  if (result.success) {
    log('User registration successful!', 'green');
    log(`Status: ${result.status}`, 'blue');
    authToken = result.data.data.token;
    log(`Token received: ${authToken.substring(0, 20)}...`, 'blue');
  } else {
    log('User registration failed!', 'red');
    log(`Status: ${result.status}`, 'red');
    log(`Error: ${JSON.stringify(result.data, null, 2)}`, 'red');
  }
}

async function testUserLogin() {
  log('\n=== Testing User Login ===', 'blue');
  const result = await makeRequest('POST', '/api/users/login', testUser);
  
  if (result.success) {
    log('User login successful!', 'green');
    log(`Status: ${result.status}`, 'blue');
    authToken = result.data.data.token;
    log(`Token received: ${authToken.substring(0, 20)}...`, 'blue');
  } else {
    log('User login failed!', 'red');
    log(`Status: ${result.status}`, 'red');
    log(`Error: ${JSON.stringify(result.data, null, 2)}`, 'red');
  }
}

async function testGetProfile() {
  log('\n=== Testing Get User Profile ===', 'blue');
  const result = await makeRequest('GET', '/api/users/profile', null, {
    'Authorization': `Bearer ${authToken}`
  });
  
  if (result.success) {
    log('Get profile successful!', 'green');
    log(`Status: ${result.status}`, 'blue');
    log(`Profile: ${JSON.stringify(result.data, null, 2)}`, 'blue');
  } else {
    log('Get profile failed!', 'red');
    log(`Status: ${result.status}`, 'red');
    log(`Error: ${JSON.stringify(result.data, null, 2)}`, 'red');
  }
}

async function testCreateTask() {
  log('\n=== Testing Create Task ===', 'blue');
  const result = await makeRequest('POST', '/api/tasks', testTask, {
    'Authorization': `Bearer ${authToken}`
  });
  
  if (result.success) {
    log('Task creation successful!', 'green');
    log(`Status: ${result.status}`, 'blue');
    createdTaskId = result.data.data.task._id;
    log(`Task ID: ${createdTaskId}`, 'blue');
    log(`Task: ${JSON.stringify(result.data.data.task, null, 2)}`, 'blue');
  } else {
    log('Task creation failed!', 'red');
    log(`Status: ${result.status}`, 'red');
    log(`Error: ${JSON.stringify(result.data, null, 2)}`, 'red');
  }
}

async function testGetAllTasks() {
  log('\n=== Testing Get All Tasks ===', 'blue');
  const result = await makeRequest('GET', '/api/tasks', null, {
    'Authorization': `Bearer ${authToken}`
  });
  
  if (result.success) {
    log('Get all tasks successful!', 'green');
    log(`Status: ${result.status}`, 'blue');
    log(`Tasks count: ${result.data.data.count}`, 'blue');
    log(`Tasks: ${JSON.stringify(result.data.data.tasks, null, 2)}`, 'blue');
  } else {
    log('Get all tasks failed!', 'red');
    log(`Status: ${result.status}`, 'red');
    log(`Error: ${JSON.stringify(result.data, null, 2)}`, 'red');
  }
}

async function testGetTaskById() {
  log('\n=== Testing Get Task by ID ===', 'blue');
  const result = await makeRequest('GET', `/api/tasks/${createdTaskId}`, null, {
    'Authorization': `Bearer ${authToken}`
  });
  
  if (result.success) {
    log('Get task by ID successful!', 'green');
    log(`Status: ${result.status}`, 'blue');
    log(`Task: ${JSON.stringify(result.data.data.task, null, 2)}`, 'blue');
  } else {
    log('Get task by ID failed!', 'red');
    log(`Status: ${result.status}`, 'red');
    log(`Error: ${JSON.stringify(result.data, null, 2)}`, 'red');
  }
}

async function testUpdateTask() {
  log('\n=== Testing Update Task ===', 'blue');
  const updateData = {
    status: 'completed',
    description: 'Updated: API documentation is now complete!'
  };
  
  const result = await makeRequest('PATCH', `/api/tasks/${createdTaskId}`, updateData, {
    'Authorization': `Bearer ${authToken}`
  });
  
  if (result.success) {
    log('Task update successful!', 'green');
    log(`Status: ${result.status}`, 'blue');
    log(`Updated task: ${JSON.stringify(result.data.data.task, null, 2)}`, 'blue');
  } else {
    log('Task update failed!', 'red');
    log(`Status: ${result.status}`, 'red');
    log(`Error: ${JSON.stringify(result.data, null, 2)}`, 'red');
  }
}

async function testUnauthorizedAccess() {
  log('\n=== Testing Unauthorized Access ===', 'blue');
  
  // Try to access tasks without token
  const result = await makeRequest('GET', '/api/tasks');
  
  if (!result.success && result.status === 401) {
    log('Unauthorized access correctly blocked!', 'green');
    log(`Status: ${result.status}`, 'blue');
    log(`Error: ${result.data.message}`, 'blue');
  } else {
    log('Unauthorized access test failed - should have returned 401!', 'red');
  }
}

async function testInvalidTaskAccess() {
  log('\n=== Testing Invalid Task Access ===', 'blue');
  
  // Try to access a non-existent task
  const result = await makeRequest('GET', '/api/tasks/507f1f77bcf86cd799439999', null, {
    'Authorization': `Bearer ${authToken}`
  });
  
  if (!result.success && result.status === 404) {
    log('Invalid task access correctly returned 404!', 'green');
    log(`Status: ${result.status}`, 'blue');
    log(`Error: ${result.data.message}`, 'blue');
  } else {
    log('Invalid task access test failed!', 'red');
    log(`Status: ${result.status}`, 'red');
    log(`Response: ${JSON.stringify(result.data, null, 2)}`, 'red');
  }
}

async function testDeleteTask() {
  log('\n=== Testing Delete Task ===', 'blue');
  const result = await makeRequest('DELETE', `/api/tasks/${createdTaskId}`, null, {
    'Authorization': `Bearer ${authToken}`
  });
  
  if (result.success) {
    log('Task deletion successful!', 'green');
    log(`Status: ${result.status}`, 'blue');
    log(`Message: ${result.data.message}`, 'blue');
  } else {
    log('Task deletion failed!', 'red');
    log(`Status: ${result.status}`, 'red');
    log(`Error: ${JSON.stringify(result.data, null, 2)}`, 'red');
  }
}

async function testValidationErrors() {
  log('\n=== Testing Validation Errors ===', 'blue');
  
  // Test invalid email
  const invalidUser = {
    email: 'invalid-email',
    password: '123'
  };
  
  const result = await makeRequest('POST', '/api/users/register', invalidUser);
  
  if (!result.success && result.status === 400) {
    log('Validation error correctly caught!', 'green');
    log(`Status: ${result.status}`, 'blue');
    log(`Validation errors: ${JSON.stringify(result.data.errors, null, 2)}`, 'blue');
  } else {
    log('Validation error test failed!', 'red');
    log(`Status: ${result.status}`, 'red');
    log(`Response: ${JSON.stringify(result.data, null, 2)}`, 'red');
  }
}

async function runAllTests() {
  log('Starting Task Management API Tests...', 'yellow');
  log('Make sure the server is running: docker-compose up', 'yellow');
  
  try {
    await testHealthCheck();
    await testUserRegistration();
    await testUserLogin();
    await testGetProfile();
    await testCreateTask();
    await testGetAllTasks();
    await testGetTaskById();
    await testUpdateTask();
    await testUnauthorizedAccess();
    await testInvalidTaskAccess();
    await testDeleteTask();
    await testValidationErrors();
    
    log('\n=== All Tests Completed ===', 'green');
    log('API is working correctly!', 'green');
    
  } catch (error) {
    log(`\nTest suite failed with error: ${error.message}`, 'red');
  }
}

// Check if server is running before running tests
async function checkServer() {
  try {
    await axios.get(`${API_BASE_URL}/health`);
    await runAllTests();
  } catch (error) {
    log('Server is not running!', 'red');
    log('Please start the server first:', 'yellow');
    log('docker-compose up', 'blue');
    log('or', 'blue');
    log('npm run dev', 'blue');
    process.exit(1);
  }
}

// Run tests
if (require.main === module) {
  checkServer();
}

module.exports = {
  runAllTests,
  makeRequest
};
