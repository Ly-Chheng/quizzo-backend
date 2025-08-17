# Educational Quiz Kit

A simple, extensible command-line quiz application built with Python. This project is a great starting point for building interactive educational tools and kits. It allows you to create quizzes on different subjects with customizable questions, options, and explanations.

## Features

* **Modular Design:** Easily add new subjects and questions by simply editing a dictionary. No need to change the core logic.
* **Multiple Subjects:** Supports multiple categories (like Science, History) that users can choose from.
* **Randomized Questions:** Questions are shuffled for each quiz session to prevent rote memorization.
* **Immediate Feedback:** Users get instant feedback on their answers, including the correct solution and a helpful explanation.
* **Performance Summary:** Provides a final score and a concluding message to encourage learning.

## Quick Start

  Install the executable. The executable's major version will match:

```bash
    cp .env.example .env
```

  Install dependencies:

```bash
    npm install
```

  Start the server:

```bash
    npm start
```

  View the website at: http://localhost:3000/api-docs

## Directory Structure

```python
/your-project-name
├── /src
│   ├── /api                  # API-specific concerns (routes, controllers)
│   │   ├── /controllers      # Logic for handling requests, calling services
│   │   │   ├── user.controller.js
│   │   │   ├── product.controller.js
│   │   │   └── index.js      # Export all controllers
│   │   ├── /middlewares      # Express middleware functions
│   │   │   ├── auth.middleware.js
│   │   │   ├── error.middleware.js
│   │   │   └── index.js
│   │   └── /routes           # Express router definitions
│   │       ├── user.routes.js
│   │       ├── product.routes.js
│   │       └── index.js      # Combine and export all routes
│   │
│   ├── /config               # Application configuration settings
│   │   ├── database.js
│   │   ├── environment.js
│   │   └── index.js          # Load and export configuration
│   │
│   ├── /constants            # Constants and enums
│   │   └── httpStatus.js
│   │
│   ├── /db                   # Database-related files
│   │   ├── /migrations       # Database migrations (e.g., using Knex or Sequelize)
│   │   └── /models           # Database models (e.g., Mongoose schemas, Sequelize models)
│   │       ├── user.model.js
│   │       └── product.model.js
│   │
│   ├── /services             # Business logic layer
│   │   ├── user.service.js
│   │   ├── product.service.js
│   │   └── index.js          # Export all services
│   │
│   ├── /utils                # Utility functions (helpers)
│   │   ├── logger.js
│   │   ├── password.js
│   │   └── index.js
│   │
│   ├── app.js                # Main application file (Express setup, middleware)
│   └── server.js             # Entry point (starts the server)
│
├── .env.example              # Example environment file
├── .gitignore                # Files to ignore in Git
├── package.json              # Project dependencies and scripts
└── README.md                 # Project documentation
```

You need to have Python 3.x installed on your system. You can check your version by running this command:

```sh
python --version
```

## License

  [MIT](LICENSE)