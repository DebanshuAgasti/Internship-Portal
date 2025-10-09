There are different steps in making the backend.
1:Choosing the tech stack:-
 Backend framework- here we need the express.js
 Database- We are using two things:-
                                    primary Database:- postgre SQL is used for the structured databse but it cannot be heplful if the data changes(schema structure change),but since here no schema is changed so we have used the postgreSQL
                                    Database tool: An object-relational mapper which helps us to interract with the the database like-:prisma
 Frontend - React.js,HTML,CSS,JavaScript
 Recommendation system- we are using the collaborative data of login data and data from different API's to recommend the user the best suitable course.
 Block chain- we are using the block chain to store the certificates of the user in a secure way so that no one can tamper with it and also to scan wheteher the certificate is valid or not.
2:Setting up the server:-
    Here we have to understand the base from where we have to connect every other thing like database,frontend,blockchain,recommendation system.
    This what your folder system should look like:-
        📁 project-root/
        ├── 📄 .gitignore             # Tells Git which files to ignore (like node_modules and .env)
        ├── 📄 README.md               # This is the project documentation.
        │
        ├── 📁 backend/
        │   ├── 📁 node_modules/         # This is the node package
        │   ├── 📁 prisma/               # Database control center
        │   │   ├── 📄 schema.prisma     # The Blueprint for your database
        │   │   └── 📁 migrations/       # The historical log of all database changes
        │   │
        │   ├── 📁 src/                  # Your main application's source code
        │   │   ├── 📁 api/              # Folder to hold all backend logics.
        │   │   │   ├── 📁 controllers/ # The "brains" - handles request logic.It has the file that does the main action.
        │   │   │   │   ├── userController.js
        │   │   │   │   └── internshipController.js
        │   │   │   │
        │   │   │   ├── 📁 middleware/  # The "security guards" for your routes.It checks the file is going right or not.
        │   │   │   │   └── authMiddleware.js
        │   │   │   │
        │   │   │   └── 📁 routes/      # The "addresses" or URLs for your API.It shows the feature or show that we can do login,register user or get all internship.
        │   │   │       ├── userRoutes.js
        │   │   │       └── internshipRoutes.js
        │   │   │
        │   │   ├── 📁 config/           # This stores settings and also it contains the configuration of the code how it should run in different areas or in different devices or in os.
        │   │   ├── 📁 services/         # For complex business logic (e.g., AI model integration)
        │   │   │
        │   │   ├── 📄 app.js            # The central switchboard - configures Express and connects routes.It main function is to connect every part of the server before creating or opening the server.
        │   │   └── 📄 server.js         # The "power button" - starts the server.It starts the server and listens for incoming requests.
        │   │
        │   ├── 📄 .env                  # It contains the Database_URL and all essential thing which should not be shared.
        │   ├── 📄 package.json          # List of backend dependencies and project info
        │   └── 📄 package-lock.json     # (Generated) Exact versions of dependencies
        │
        └── 📁 frontend/
            ├── 📄 index.html            # The main HTML structure of your website
            ├── 📁 css/
            │   └── 📄 style.css         # Your website's styling
            └── 📁 js/
                └── 📄 script.js        # Your website's interactivity (fetching data from the backend)

