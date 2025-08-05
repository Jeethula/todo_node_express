const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory storage for todos
let todos = [
  {
    id: 1,
    title: "Learn Express.js",
    description: "Study Express.js framework for building APIs",
    completed: false,
    priority: "high",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "Build Todo API",
    description: "Create a complete todo backend with all HTTP methods",
    completed: true,
    priority: "medium",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let nextId = 3;

// Helper function to find todo by ID
const findTodoById = (id) => {
  return todos.find(todo => todo.id === parseInt(id));
};

// Helper function to generate new ID
const generateId = () => {
  return nextId++;
};

// Routes

// GET /api/todos - Get all todos
app.get('/api/todos', (req, res) => {
  try {
    const { completed, priority, search } = req.query;
    let filteredTodos = [...todos];

    // Filter by completion status
    if (completed !== undefined) {
      const isCompleted = completed === 'true';
      filteredTodos = filteredTodos.filter(todo => todo.completed === isCompleted);
    }

    // Filter by priority
    if (priority) {
      filteredTodos = filteredTodos.filter(todo => todo.priority === priority);
    }

    // Search by title or description
    if (search) {
      const searchLower = search.toLowerCase();
      filteredTodos = filteredTodos.filter(todo => 
        todo.title.toLowerCase().includes(searchLower) ||
        todo.description.toLowerCase().includes(searchLower)
      );
    }

    res.status(200).json({
      success: true,
      data: filteredTodos,
      count: filteredTodos.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// GET /api/todos/:id - Get a specific todo
app.get('/api/todos/:id', (req, res) => {
  try {
    const todo = findTodoById(req.params.id);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
        message: `Todo with id ${req.params.id} does not exist`
      });
    }

    res.status(200).json({
      success: true,
      data: todo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// POST /api/todos - Create a new todo
app.post('/api/todos', (req, res) => {
  try {
    const { title, description, priority = 'medium' } = req.body;

    // Validation
    if (!title || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Title is required'
      });
    }

    if (priority && !['low', 'medium', 'high'].includes(priority)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Priority must be low, medium, or high'
      });
    }

    const newTodo = {
      id: generateId(),
      title: title.trim(),
      description: description ? description.trim() : '',
      completed: false,
      priority,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    todos.push(newTodo);

    res.status(201).json({
      success: true,
      data: newTodo,
      message: 'Todo created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// PUT /api/todos/:id - Update a todo completely
app.put('/api/todos/:id', (req, res) => {
  try {
    const todoIndex = todos.findIndex(todo => todo.id === parseInt(req.params.id));
    
    if (todoIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
        message: `Todo with id ${req.params.id} does not exist`
      });
    }

    const { title, description, completed, priority } = req.body;

    // Validation
    if (!title || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Title is required'
      });
    }

    if (priority && !['low', 'medium', 'high'].includes(priority)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Priority must be low, medium, or high'
      });
    }

    const updatedTodo = {
      ...todos[todoIndex],
      title: title.trim(),
      description: description ? description.trim() : '',
      completed: completed !== undefined ? completed : todos[todoIndex].completed,
      priority: priority || todos[todoIndex].priority,
      updatedAt: new Date().toISOString()
    };

    todos[todoIndex] = updatedTodo;

    res.status(200).json({
      success: true,
      data: updatedTodo,
      message: 'Todo updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// PATCH /api/todos/:id - Partially update a todo
app.patch('/api/todos/:id', (req, res) => {
  try {
    const todoIndex = todos.findIndex(todo => todo.id === parseInt(req.params.id));
    
    if (todoIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
        message: `Todo with id ${req.params.id} does not exist`
      });
    }

    const { title, description, completed, priority } = req.body;

    // Validation
    if (title !== undefined && title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Title cannot be empty'
      });
    }

    if (priority && !['low', 'medium', 'high'].includes(priority)) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Priority must be low, medium, or high'
      });
    }

    const updatedTodo = {
      ...todos[todoIndex],
      ...(title !== undefined && { title: title.trim() }),
      ...(description !== undefined && { description: description.trim() }),
      ...(completed !== undefined && { completed }),
      ...(priority && { priority }),
      updatedAt: new Date().toISOString()
    };

    todos[todoIndex] = updatedTodo;

    res.status(200).json({
      success: true,
      data: updatedTodo,
      message: 'Todo updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// DELETE /api/todos/:id - Delete a todo
app.delete('/api/todos/:id', (req, res) => {
  try {
    const todoIndex = todos.findIndex(todo => todo.id === parseInt(req.params.id));
    
    if (todoIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
        message: `Todo with id ${req.params.id} does not exist`
      });
    }

    const deletedTodo = todos.splice(todoIndex, 1)[0];

    res.status(200).json({
      success: true,
      data: deletedTodo,
      message: 'Todo deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// DELETE /api/todos - Delete all todos
app.delete('/api/todos', (req, res) => {
  try {
    const deletedCount = todos.length;
    todos = [];

    res.status(200).json({
      success: true,
      message: `All todos deleted successfully`,
      deletedCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// PATCH /api/todos/:id/toggle - Toggle todo completion status
app.patch('/api/todos/:id/toggle', (req, res) => {
  try {
    const todoIndex = todos.findIndex(todo => todo.id === parseInt(req.params.id));
    
    if (todoIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
        message: `Todo with id ${req.params.id} does not exist`
      });
    }

    todos[todoIndex].completed = !todos[todoIndex].completed;
    todos[todoIndex].updatedAt = new Date().toISOString();

    res.status(200).json({
      success: true,
      data: todos[todoIndex],
      message: `Todo ${todos[todoIndex].completed ? 'completed' : 'uncompleted'} successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// GET /api/todos/stats - Get todo statistics
app.get('/api/todos/stats', (req, res) => {
  try {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    const highPriority = todos.filter(todo => todo.priority === 'high').length;
    const mediumPriority = todos.filter(todo => todo.priority === 'medium').length;
    const lowPriority = todos.filter(todo => todo.priority === 'low').length;

    res.status(200).json({
      success: true,
      data: {
        total,
        completed,
        pending,
        completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
        priorityBreakdown: {
          high: highPriority,
          medium: mediumPriority,
          low: lowPriority
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Todo API is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Not found',
    message: `Route ${req.originalUrl} not found`
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: error.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Todo API server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`📝 API docs: http://localhost:${PORT}/api/todos`);
}); 