# Todo Backend API

A complete RESTful API for managing todos built with Express.js and in-memory array storage.

## Features

- ✅ Full CRUD operations (Create, Read, Update, Delete)
- 🔍 Search and filtering capabilities
- 📊 Statistics and analytics
- 🛡️ Input validation and error handling
- 🔄 Toggle completion status
- 📈 Priority management (low, medium, high)
- 🏥 Health check endpoint

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd todo_backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication
Currently, this API doesn't require authentication. All endpoints are publicly accessible.

### Response Format
All API responses follow this format:
```json
{
  "success": boolean,
  "data": any,
  "message": string,
  "count": number
}
```

---

## Endpoints

### 1. Get All Todos
**GET** `/api/todos`

**Purpose**: Retrieve all todos with optional filtering and search

**Query Parameters**:
- `completed` (optional): Filter by completion status (`true`/`false`)
- `priority` (optional): Filter by priority (`low`/`medium`/`high`)
- `search` (optional): Search in title and description

**Example Request**:
```bash
curl -X GET "http://localhost:3000/api/todos?completed=false&priority=high&search=learn"
```

**Success Response** (200):
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Learn Express.js",
      "description": "Study Express.js framework for building APIs",
      "completed": false,
      "priority": "high",
      "createdAt": "2023-12-01T10:00:00.000Z",
      "updatedAt": "2023-12-01T10:00:00.000Z"
    }
  ],
  "count": 1
}
```

---

### 2. Get Single Todo
**GET** `/api/todos/:id`

**Purpose**: Retrieve a specific todo by ID

**Path Parameters**:
- `id` (required): Todo ID

**Example Request**:
```bash
curl -X GET "http://localhost:3000/api/todos/1"
```

**Success Response** (200):
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Study Express.js framework for building APIs",
    "completed": false,
    "priority": "high",
    "createdAt": "2023-12-01T10:00:00.000Z",
    "updatedAt": "2023-12-01T10:00:00.000Z"
  }
}
```

**Error Response** (404):
```json
{
  "success": false,
  "error": "Todo not found",
  "message": "Todo with id 999 does not exist"
}
```

---

### 3. Create Todo
**POST** `/api/todos`

**Purpose**: Create a new todo

**Request Body**:
```json
{
  "title": "string (required)",
  "description": "string (optional)",
  "priority": "low|medium|high (optional, default: medium)"
}
```

**Example Request**:
```bash
curl -X POST "http://localhost:3000/api/todos" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Build React App",
    "description": "Create a modern React application",
    "priority": "high"
  }'
```

**Success Response** (201):
```json
{
  "success": true,
  "data": {
    "id": 3,
    "title": "Build React App",
    "description": "Create a modern React application",
    "completed": false,
    "priority": "high",
    "createdAt": "2023-12-01T10:00:00.000Z",
    "updatedAt": "2023-12-01T10:00:00.000Z"
  },
  "message": "Todo created successfully"
}
```

**Error Response** (400):
```json
{
  "success": false,
  "error": "Validation error",
  "message": "Title is required"
}
```

---

### 4. Update Todo (Complete)
**PUT** `/api/todos/:id`

**Purpose**: Completely replace a todo with new data

**Path Parameters**:
- `id` (required): Todo ID

**Request Body**:
```json
{
  "title": "string (required)",
  "description": "string (optional)",
  "completed": "boolean (optional)",
  "priority": "low|medium|high (optional)"
}
```

**Example Request**:
```bash
curl -X PUT "http://localhost:3000/api/todos/1" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Express.js and Node.js",
    "description": "Study Express.js and Node.js frameworks",
    "completed": true,
    "priority": "medium"
  }'
```

**Success Response** (200):
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express.js and Node.js",
    "description": "Study Express.js and Node.js frameworks",
    "completed": true,
    "priority": "medium",
    "createdAt": "2023-12-01T10:00:00.000Z",
    "updatedAt": "2023-12-01T10:30:00.000Z"
  },
  "message": "Todo updated successfully"
}
```

---

### 5. Update Todo (Partial)
**PATCH** `/api/todos/:id`

**Purpose**: Partially update a todo

**Path Parameters**:
- `id` (required): Todo ID

**Request Body** (all fields optional):
```json
{
  "title": "string (optional)",
  "description": "string (optional)",
  "completed": "boolean (optional)",
  "priority": "low|medium|high (optional)"
}
```

**Example Request**:
```bash
curl -X PATCH "http://localhost:3000/api/todos/1" \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true,
    "priority": "low"
  }'
```

**Success Response** (200):
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Study Express.js framework for building APIs",
    "completed": true,
    "priority": "low",
    "createdAt": "2023-12-01T10:00:00.000Z",
    "updatedAt": "2023-12-01T10:30:00.000Z"
  },
  "message": "Todo updated successfully"
}
```

---

### 6. Toggle Todo Completion
**PATCH** `/api/todos/:id/toggle`

**Purpose**: Toggle the completion status of a todo

**Path Parameters**:
- `id` (required): Todo ID

**Example Request**:
```bash
curl -X PATCH "http://localhost:3000/api/todos/1/toggle"
```

**Success Response** (200):
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Study Express.js framework for building APIs",
    "completed": true,
    "priority": "high",
    "createdAt": "2023-12-01T10:00:00.000Z",
    "updatedAt": "2023-12-01T10:30:00.000Z"
  },
  "message": "Todo completed successfully"
}
```

---

### 7. Delete Todo
**DELETE** `/api/todos/:id`

**Purpose**: Delete a specific todo

**Path Parameters**:
- `id` (required): Todo ID

**Example Request**:
```bash
curl -X DELETE "http://localhost:3000/api/todos/1"
```

**Success Response** (200):
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Study Express.js framework for building APIs",
    "completed": false,
    "priority": "high",
    "createdAt": "2023-12-01T10:00:00.000Z",
    "updatedAt": "2023-12-01T10:00:00.000Z"
  },
  "message": "Todo deleted successfully"
}
```

---

### 8. Delete All Todos
**DELETE** `/api/todos`

**Purpose**: Delete all todos

**Example Request**:
```bash
curl -X DELETE "http://localhost:3000/api/todos"
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "All todos deleted successfully",
  "deletedCount": 5
}
```

---

### 9. Get Todo Statistics
**GET** `/api/todos/stats`

**Purpose**: Get statistics about todos

**Example Request**:
```bash
curl -X GET "http://localhost:3000/api/todos/stats"
```

**Success Response** (200):
```json
{
  "success": true,
  "data": {
    "total": 10,
    "completed": 6,
    "pending": 4,
    "completionRate": 60,
    "priorityBreakdown": {
      "high": 3,
      "medium": 4,
      "low": 3
    }
  }
}
```

---

### 10. Health Check
**GET** `/health`

**Purpose**: Check if the API is running

**Example Request**:
```bash
curl -X GET "http://localhost:3000/health"
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Todo API is running",
  "timestamp": "2023-12-01T10:00:00.000Z"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Validation error",
  "message": "Title is required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Todo not found",
  "message": "Todo with id 999 does not exist"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error",
  "message": "Something went wrong"
}
```

---

## Data Model

### Todo Object
```typescript
interface Todo {
  id: number;           // Unique identifier
  title: string;        // Todo title (required)
  description: string;  // Todo description (optional)
  completed: boolean;   // Completion status
  priority: 'low' | 'medium' | 'high';  // Priority level
  createdAt: string;    // ISO 8601 timestamp
  updatedAt: string;    // ISO 8601 timestamp
}
```

---

## Development

### Scripts
- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with auto-reload
- `npm test` - Run tests (not implemented yet)

### Environment Variables
- `PORT` - Server port (default: 3000)

### Dependencies
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `helmet` - Security middleware
- `morgan` - HTTP request logger

---

## Testing the API

You can test the API using curl, Postman, or any HTTP client. Here are some example requests:

### Create a todo
```bash
curl -X POST "http://localhost:3000/api/todos" \
  -H "Content-Type: application/json" \
  -d '{"title": "Test Todo", "priority": "high"}'
```

### Get all todos
```bash
curl -X GET "http://localhost:3000/api/todos"
```

### Update a todo
```bash
curl -X PATCH "http://localhost:3000/api/todos/1" \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Delete a todo
```bash
curl -X DELETE "http://localhost:3000/api/todos/1"
```

---

## Notes

- Data is stored in memory (array) and will be reset when the server restarts
- No authentication is required for any endpoints
- All timestamps are in ISO 8601 format
- The API includes comprehensive error handling and validation
- CORS is enabled for cross-origin requests
- Security headers are added using helmet middleware
- Request logging is enabled using morgan

---

## License

MIT License 