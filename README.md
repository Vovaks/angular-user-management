# Angular User Management Application

Angular version of a user management application with full CRUD operations.

## 🚀 Features

### Core Functionality ✅

* **User List** - Load and display users from API
* **Search** - Real-time search by name, email, and username
* **Custom Styling** - CSS/SCSS without UI frameworks
* **Responsive Design** - Mobile-friendly interface
* **Add User** - Creation form with validation
* **Edit User** - Modify existing user data
* **Delete User** - Delete with confirmation
* **Confirmation Dialogs** - Prevent accidental deletions

## 📁 Project Structure

```
angular-user-management/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── user-list/          # Main component with list
│   │   │   ├── user-card/          # User card component
│   │   │   ├── user-modal/         # Create/edit modal window
│   │   │   └── confirm-dialog/     # Delete confirmation dialog
│   │   ├── services/
│   │   │   └── user.service.ts     # API service
│   │   ├── models/
│   │   │   └── user.model.ts       # User interface
│   │   ├── app.component.ts        # Root component
│   │   ├── app.config.ts           # Application configuration
│   │   └── app.routes.ts           # Routes
│   ├── styles/
│   │   └── styles.scss             # Global styles
│   ├── index.html                  # HTML entry point
│   └── main.ts                     # TypeScript entry point
├── angular.json                    # Angular CLI configuration
├── package.json                    # Project dependencies
└── tsconfig.json                   # TypeScript configuration
```

## 🛠️ Technologies

- **Angular 18** - Standalone components
- **TypeScript** - Strict typing
- **RxJS** - Reactive programming
- **SCSS** - Modern styles
- **HttpClient** - HTTP requests
- **FormsModule** - Form handling

## 📦 Installation

```bash
# Install dependencies
yarn install
```

## 🚀 Running

```bash
# Start dev server
yarn start

# Application will open at http://localhost:4200
```

## 🏗️ Build

```bash
# Production build
yarn build

# Files will be in the dist/ directory
```

## 🎯 API

The application uses JSONPlaceholder API:
- Endpoint: `https://jsonplaceholder.typicode.com/users`
- Operations: GET, POST, PUT, DELETE

## 🔥 Key Implementation Features

### Form Validation
Built-in validation with real-time error display.

### Responsive Design
Fully responsive interface for all screen sizes.

### Animations
Smooth CSS animations for modals and cards.

## 📝 TODO / Roadmap

- [ ] Add unit tests (Jasmine/Karma)
- [ ] Add E2E tests (Cypress)
- [ ] Implement pagination for large lists
- [ ] Add sorting (by name, email, etc.)
- [ ] Advanced filters
- [ ] API error handling with notifications
- [ ] Loading states (loading spinners)
- [ ] Environment variables for API
- [ ] Dark theme
- [ ] Data export (CSV, JSON)
- [ ] Internationalization (i18n)

Open `src/app/services/user.service.ts` and modify `apiUrl`.

## 🚀 angular-cli-ghpages is ready!
  
1. Docs: https://github.com/angular-schule/angular-cli-ghpages
2. Deploy via: ng deploy
3. site: https://vovaks.github.io/angular-user-management/

## Screenshots

### Desktop view
![Desktop main page](.github/images/angular-user-management.png)

## 📄 License

MIT
