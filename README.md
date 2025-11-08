# Menu Management Backend Server

Menu Management Backend Server This project provides a backend solution for managing restaurant menus, including categories, subcategories, and individual food items. It's built with Node.js, Express, and MongoDB, designed to be flexible and easy to integrate with any frontend application.


## Getting Started

Follow these steps to get your development environment up and running.

### Prerequisites

Make sure you have the following installed:

- Node.js 
- MongoDB

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository_url>
   cd menu-backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**

   Create a `.env` file in the root directory of the project and add your MongoDB connection string:

   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=3000
   ```
   Replace `your_mongodb_connection_string` with your actual MongoDB URI

### Running the Server

To start the development server, run:

```bash
npm run dev
```

The API will be accessible at `http://localhost:3000` (or the port you specified in your `.env` file).

## API Endpoints

For a detailed guide on all available API endpoints, how to interact with them, and example requests, please refer to the [TESTING_GUIDE.md](TESTING_GUIDE.md) file.

This guide covers:
- Creating, viewing, updating Categories.
- Creating, viewing, updating SubCategories (linked to Categories).
- Creating, viewing, updating Items (linked to Categories and SubCategories).

## Short answer to questions
Which database you have chosen and why?
- I chose MongoDB for its schema flexibility and seamless integration with Node.js through Mongoose. Since menu items, categories, and subcategories can have varying attributes, a NoSQL structure allowed me to adapt easily as the data model evolved.

3 things that you learned from this assignment:

- Clarity in API design: Building structured and consistent endpoints for hierarchical data significantly improves maintainability.

- Handling hierarchical relationships: Designing logical relationships among categories, subcategories, and items deepened my understanding of data modeling.

- Robust error handling: Implementing a centralized error handler for validation and database errors made the API more stable and user-friendly.

What was the most difficult part of the assignment?
- Implementing tax inheritance and calculation across categories, subcategories, and items was the challenging part. Ensuring correct overrides and consistent total amount calculations required careful use of Mongoose middleware and a clear understanding of data flow.

What you would have done differently given more time?
- With more time, I’d also add authentication and authorization to make the API production-ready and secure for real-world use.