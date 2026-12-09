# RecipeShare: Online Recipe Sharing Platform

RecipeShare is a web-based recipe sharing site where users can browse, search, save and add recipes.
It is a college project (B.Tech CSE, 2nd year). **This repository contains the working frontend prototype.**
The Java backend (Servlets/JSP, JDBC, MySQL) is planned and documented as future work.

![Home page](docs/screenshots/home.png)

## Features
- Home page with categories and popular recipes
- Browse page with live search (recipe name or ingredient) and category filter
- Recipe details with ingredients and steps
- Login/Register screens (demo only)
- Add Recipe form, My Recipes, and Favorites (heart button)
- User profile and a simple Admin dashboard (stats and delete)
- Responsive layout for phones and desktops

| Browse | Recipe details | Admin dashboard |
|---|---|---|
| ![Browse](docs/screenshots/browse.png) | ![Recipe](docs/screenshots/recipe.png) | ![Admin](docs/screenshots/admin.png) |

## Requirements
- Any modern browser (Chrome, Edge, Firefox)
- Optional, only to run the tests: [Node.js](https://nodejs.org) 18 or newer

Nothing else is needed. No Java, Maven, MySQL or Tomcat is required for this prototype.

## How to run
1. Download or clone the repository.
2. Open `index.html` in your browser (double-click it).
3. Try the flow: Browse -> open a recipe -> tap the heart -> Register -> Add Recipe -> My Recipes -> Admin.

## How to run the tests
```
node tests/test-utils.js
```
Expected result: `8 tests passed`. Manual test cases for every page are in [docs/testing.md](docs/testing.md).

## Project structure
```
RecipeShare/
├── index.html, browse.html, recipe.html        pages (Home, Browse, Recipe Details)
├── login.html, add-recipe.html, my-recipes.html
├── favorites.html, profile.html, admin.html
├── css/style.css                               all styling
├── js/
│   ├── data.js        sample recipes and categories
│   ├── utils.js       helper functions (tested) and data access
│   ├── ui.js          navbar, footer, recipe cards, heart button
│   ├── pages.js       one function per page
│   └── main.js        entry point, starts the page
├── tests/test-utils.js                         unit tests (Node, no framework)
└── docs/
    ├── ER-diagram-and-database-design.md       ER diagram and proposed SQL
    ├── testing.md                              manual test cases
    ├── presentation-outline.md                 review presentation notes
    └── screenshots/                            UI screenshots
```

## How the code works
- Every page has `<body data-page="...">`. `main.js` reads it and runs the matching function from `pages.js`.
- `ui.js` draws the shared navbar, footer and recipe cards. `utils.js` holds small reusable helpers.
- Favorites, the "logged-in" name and added recipes are stored with `localStorage` (browser only).
- User-entered text is escaped with `esc()` before being shown on the page.

## Limitations (this is a prototype)
- **No real authentication.** Login only saves a name in the browser. No password is checked or stored.
- **No database.** Data lives in `localStorage` and is lost when browser data is cleared.
- **No server-side security.** The Admin page is open to anyone and is only a layout demo.

## Planned architecture (future work)
Java 17, Jakarta Servlets/JSP, JDBC, MySQL, Maven, Tomcat 10.1.
`Browser -> Servlet (controller) -> DAO (JDBC) -> MySQL`, with JSPs as views.
Each HTML page becomes a JSP; each function in `pages.js` becomes a Servlet. The database design is in
[docs/ER-diagram-and-database-design.md](docs/ER-diagram-and-database-design.md).

## Future development
1. Maven project with Servlets/JSP; convert each HTML page to a JSP
2. MySQL schema and DAO classes using JDBC `PreparedStatement`
3. Registration and login with hashed passwords (e.g. BCrypt) and `HttpSession`
4. Replace `data.js` and `localStorage` with database queries
5. Role-based admin access with server-side checks, and recipe approval
6. Server-side validation, image upload, ratings and comments
7. Deployment on Tomcat 10.1

## Team
| Name | Roll no. | Contribution |
|---|---|---|
| [add name] | (add roll no.) | (e.g. UI pages and CSS) |
| [add name] | (add roll no.) | (e.g. JavaScript logic and tests) |
| [add name] | (add roll no.) | (e.g. database design and documentation) |

## License
MIT License. See [LICENSE](LICENSE).
