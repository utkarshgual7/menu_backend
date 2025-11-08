# Menu Management Backend Server Testing Guide

This guide provides instructions on how to test the Menu Management Backend Server. The API follows a hierarchical structure:
- **Categories** can have multiple **SubCategories**.
- **SubCategories** can have multiple **Items**.


## 1. Categories

### Endpoints:

- `POST /api/categories` - Create a new category.
- `GET /api/categories` - Get all categories.
- `GET /api/categories/:id` - Get a category by its ID.
- `GET /api/categories/name/:name` - Get a category by its name.
- `PUT /api/categories/:id` - Update a category by its ID.

### Testing Steps:

#### 1.1 Create a Category

**Request:**
```bash
curl -X POST http://localhost:3000/api/categories \
-H "Content-Type: application/json" \
-d '{ "name": "Beverages", "description": "All kinds of drinks", "taxApplicability": true, "tax": 5, "taxType": "percentage" }'
```

**Response:**
```json
{
  "message": "Category created successfully",
  "data": {
    "_id": "<category_id>",
    "name": "Beverages",
    "description": "All kinds of drinks",
    "taxApplicability": true,
    "tax": 5,
    "taxType": "percentage",
    "createdAt": "<timestamp>",
    "updatedAt": "<timestamp>",
    "__v": 0
  }
}
```

#### 1.2 Get All Categories

**Request:**
```bash
curl -X GET http://localhost:3000/api/categories
```

**Response:**
```json
{
  "message": "Categories retrieved successfully",
  "count": 1,
  "data": [
    {
      "_id": "<category_id>",
      "name": "Beverages",
      "description": "All kinds of drinks",
      "taxApplicability": true,
      "tax": 5,
      "taxType": "percentage",
      "createdAt": "<timestamp>",
      "updatedAt": "<timestamp>",
      "__v": 0
    }
  ]
}
```

#### 1.3 Get Category by ID

**Request:** (Replace `<category_id>` with the actual ID from creation)
```bash
curl -X GET http://localhost:3000/api/categories/<category_id>
```

#### 1.4 Update Category

**Request:** (Replace `<category_id>` with the actual ID)
```bash
curl -X PUT http://localhost:3000/api/categories/<category_id> \
-H "Content-Type: application/json" \
-d '{ "name": "Drinks" }'
```



## 2. SubCategories

### Endpoints:

- `POST /api/categories/:categoryId/subcategories` - Create a new subcategory under a specific category.
- `GET /api/subcategories` - Get all subcategories.
- `GET /api/categories/:categoryId/subcategories` - Get all subcategories for a specific category.
- `GET /api/subcategories/:id` - Get a subcategory by its ID.
- `GET /api/subcategories/name/:name` - Get a subcategory by its name.
- `PUT /api/subcategories/:id` - Update a subcategory by its ID.



### Testing Steps:

#### 2.1 Create a SubCategory

**Request:** (Replace `<category_id>` with an existing category ID)
```bash
curl -X POST http://localhost:3000/api/categories/<category_id>/subcategories \
-H "Content-Type: application/json" \
-d '{ "name": "Hot Drinks", "description": "Coffee, Tea, etc.", "taxApplicability": null, "tax": null }'
```

**Response:**
```json
{
  "message": "SubCategory created successfully",
  "data": {
    "_id": "<subcategory_id>",
    "name": "Hot Drinks",
    "description": "Coffee, Tea, etc.",
    "categoryId": "<category_id>",
    "taxApplicability": true, // Inherited from category
    "tax": 5, // Inherited from category
    "createdAt": "<timestamp>",
    "updatedAt": "<timestamp>",
    "__v": 0
  }
}
```

#### 2.2 Get All SubCategories

**Request:**
```bash
curl -X GET http://localhost:3000/api/subcategories
```

#### 2.3 Get SubCategories by Category ID

**Request:** (Replace `<category_id>` with the actual ID)
```bash
curl -X GET http://localhost:3000/api/categories/<category_id>/subcategories
```

#### 2.4 Get SubCategory by ID

**Request:** (Replace `<subcategory_id>` with the actual ID)
```bash
curl -X GET http://localhost:3000/api/subcategories/<subcategory_id>
```

#### 2.5 Update SubCategory

**Request:** (Replace `<subcategory_id>` with the actual ID)
```bash
curl -X PUT http://localhost:3000/api/subcategories/<subcategory_id> \
-H "Content-Type: application/json" \
-d '{ "name": "Cold Drinks" }'
```


## 3. Items

### Endpoints:

- `POST /api/items` - Create a new item.
- `GET /api/items` - Get all items.
- `GET /api/categories/:categoryId/items` - Get all items for a specific category.
- `GET /api/subcategories/:subCategoryId/items` - Get all items for a specific subcategory.
- `GET /api/items/search?name=:name` - Search items by name.
- `GET /api/items/:id` - Get an item by its ID.
- `GET /api/items/name/:name` - Get an item by its name.
- `PUT /api/items/:id` - Update an item by its ID.

### Testing Steps:

#### 3.1 Create an Item

**Request:** (Replace `<category_id>` and `<subcategory_id>` with actual IDs)
```bash
curl -X POST http://localhost:3000/api/items \
-H "Content-Type: application/json" \
-d '{ "name": "Espresso", "description": "Strong coffee", "categoryId": "<category_id>", "subCategoryId": "<subcategory_id>", "baseAmount": 3.50, "taxApplicability": true, "tax": 5, "discount": 0 }'
```

**Response:**
```json
{
  "message": "Item created successfully",
  "data": {
    "_id": "<item_id>",
    "name": "Espresso",
    "description": "Strong coffee",
    "categoryId": "<category_id>",
    "subCategoryId": "<subcategory_id>",
    "taxApplicability": true,
    "tax": 5,
    "baseAmount": 3.50,
    "discount": 0,
    "totalAmount": 3.50,
    "createdAt": "<timestamp>",
    "updatedAt": "<timestamp>",
    "__v": 0,
    "finalAmount": 3.68
  }
}
```

#### 3.2 Get All Items

**Request:**
```bash
curl -X GET http://localhost:3000/api/items
```

#### 3.3 Get Items by Category ID

**Request:** (Replace `<category_id>` with the actual ID)
```bash
curl -X GET http://localhost:3000/api/categories/<category_id>/items
```

#### 3.4 Get Items by SubCategory ID

**Request:** (Replace `<subcategory_id>` with the actual ID)
```bash
curl -X GET http://localhost:3000/api/subcategories/<subcategory_id>/items
```

#### 3.5 Search Items by Name

**Request:**
```bash
curl -X GET "http://localhost:3000/api/items/search?name=Espresso"
```

#### 3.6 Get Item by ID

**Request:** (Replace `<item_id>` with the actual ID)
```bash
curl -X GET http://localhost:3000/api/items/<item_id>
```

#### 3.7 Update Item

**Request:** (Replace `<item_id>` with the actual ID)
```bash
curl -X PUT http://localhost:3000/api/items/<item_id> \
-H "Content-Type: application/json" \
-d '{ "baseAmount": 4.00 }'
```

## Important Notes:

- Replace `<category_id>`, `<subcategory_id>`, and `<item_id>` with the actual IDs returned from your `POST` requests.
- Ensure your server is running before attempting to test the endpoints.
- The `taxApplicability` and `tax` fields in subcategories and items can inherit values from their parent category/subcategory if set to `null`.
