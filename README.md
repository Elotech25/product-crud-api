# Product CRUD API

This is a simple Product CRUD API built with **Node.js** and **Express.js**.

I created this project to practise backend development and understand how APIs work.

## Features

This API supports the four basic CRUD operations:

- **Create:** Add a new product.
- **Read:** Get all products or a single product by ID.
- **Update:** Update an existing product.
- **Delete:** Delete a product.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman (for testing the API)

## Installation and Setup

Follow these steps to run the project on your computer.

### 1. Clone the repository

```bash
git clone https://github.com/Elotech25/product-crud-api.git
```

### 2. Enter the project folder

```bash
cd product-crud-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
node server.js
```

The server will run on:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get a product by ID |
| POST | `/products` | Add a new product |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Testing

I used Postman to test the API endpoints and check that they work correctly.

For POST and PUT requests, send data in JSON format.

Example:

```json
{
  "name": "Keyboard",
  "price": 25000,
  "quantity": 8
}
```

## Storage

Products are stored in a JavaScript array.

This means the data is temporary and resets when the server restarts.

## What I Learned

While building this project, I practised:

- Setting up a Node.js project.
- Working with Express.js.
- Creating API routes.
- Understanding `req.params` and `req.body`.
- Using JavaScript array methods such as `find()` and `filter()`.
- Testing API requests with Postman.
- Using Git and GitHub to manage my project.

## Author

**Elotech25**