# Smart Canteen Backend (FastAPI)

This is the FastAPI backend for the Smart Digital Canteen Management System.

## Requirements

- Python 3.8+
- pip

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Server

Start the FastAPI server with uvicorn:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The server will be running at `http://127.0.0.1:8000`

## API Documentation

Once the server is running, you can access:
- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

## API Endpoints

### Menu Routes
- `GET /menu/` - Get all menu items
- `POST /menu/` - Create a new menu item (Admin)
- `PUT /menu/{id}` - Update a menu item (Admin)
- `DELETE /menu/{id}` - Delete a menu item (Admin)

### Order Routes
- `GET /orders/` - Get all orders (Admin)
- `POST /orders/` - Create a new order (Student)
- `PUT /orders/{id}?status=<status>` - Update order status (Admin)
- `DELETE /orders/{id}` - Delete an order (Admin)

## Example API Calls

### Create a menu item:
```bash
curl -X POST "http://127.0.0.1:8000/menu/" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Masala Dosa",
    "description": "Crispy rice crepe with spiced potato filling",
    "category": "South Indian",
    "price": 60,
    "available": true
  }'
```

### Place an order:
```bash
curl -X POST "http://127.0.0.1:8000/orders/" \
  -H "Content-Type: application/json" \
  -d '{
    "student_name": "Rahul",
    "pickup_time": "11:30 AM",
    "items": [
      {"item_id": 1, "quantity": 2},
      {"item_id": 3, "quantity": 1}
    ]
  }'
```

### Update order status:
```bash
curl -X PUT "http://127.0.0.1:8000/orders/1?status=Completed"
```

## Database

The backend uses SQLite with SQLAlchemy ORM. The database file `canteen.db` will be created automatically when you first run the server.

## CORS

CORS is enabled for all origins to allow the React frontend to communicate with the backend during development.
