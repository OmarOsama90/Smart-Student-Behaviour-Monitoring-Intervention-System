# Student Behavior Dashboard

A modern, responsive React and Vite-powered dashboard application designed for school administrators and educators to monitor and manage student behavior, attendance, academic performance, and support workflows. The dashboard provides a centralized workspace for tracking student profiles, managing behavior rules, analyzing student clustering patterns, viewing aggregated metrics, and managing account settings.

**License**: Creative Commons Attribution-NoDerivatives 4.0 International (CC BY-ND 4.0)

## Features

### Core Functionality

- **Dashboard Overview**: High-level metrics and interactive Recharts visualizations for attendance trends, grade distributions, behavior incidents, and key performance indicators. Real-time data aggregation for quick insights into school-wide patterns.

- **Student Profiles**: Comprehensive student detail pages including:
  - Attendance records and patterns
  - Academic grades and performance trends
  - Behavior incidents and disciplinary history
  - Discipline records and follow-ups
  - Administrative notes and observations
  - Profile media (photos, documents)

- **Behavior Management**: Complete rule lifecycle management:
  - Create and edit custom behavior rules
  - Assign severity levels and consequences
  - Enable/disable rules as needed
  - Browse and filter existing behavior rules
  - Map behaviors to intervention strategies

- **Student Clustering & Analytics**: Advanced data analysis features:
  - Automatic student grouping and segmentation
  - Interactive scatter plot visualizations for cluster exploration
  - Detailed cluster summaries and statistics
  - Student filtering by cluster, risk level, and behavior indicators
  - Data table view for cluster membership
  - Generate and export cluster analysis reports

- **AI-Powered Analysis**: Machine learning features (where applicable):
  - Automated student risk assessment
  - Behavior pattern recognition
  - Predictive analytics for intervention opportunities
  - Data upload and model training

- **User Authentication & Authorization**: Secure access control:
  - Login and registration with form validation
  - Local session persistence with JWT tokens
  - Role-based access control (RBAC)
  - Global 401 unauthorized handling with auto-redirect
  - Password reset and account recovery flows

- **Settings & Profile Management**: User account features:
  - Profile information editing
  - Profile picture upload and deletion
  - Password update with confirmation
  - Account deletion capability
  - Preference and notification settings

- **Help Center**: Comprehensive support resources:
  - Searchable FAQ and knowledge base
  - Searchable documentation
  - Contextual help guides
  - Support contact information

## Tech Stack

### Frontend Framework & Build

- **React 19** (`^19.2.4`): Latest React with improved performance and concurrent features
- **React DOM 19** (`^19.2.4`): React renderer for the web
- **Vite 8** (`^8.0.4`): Lightning-fast build tool and development server with hot module replacement (HMR)
- **@vitejs/plugin-react** (`^6.0.1`): Official Vite plugin for React with Fast Refresh support

### Routing & Navigation

- **React Router DOM 7** (`^7.14.1`): Declarative routing with nested routes, lazy loading, and data fetching

### Styling & UI

- **Tailwind CSS 4** (`^4.2.2`): Utility-first CSS framework for responsive, modern design
- **@tailwindcss/vite** (`^4.2.2`): First-class Vite plugin for Tailwind CSS 4
- **Recharts 2** (`^2.15.4`): Composable data visualization library for interactive charts and graphs

### Form Handling & Validation

- **Formik 2** (`^2.4.9`): Form state management with automatic field tracking
- **Yup 1** (`^1.7.1`): Schema-based form validation with clear error messages

### HTTP & API Communication

- **Axios 1** (`^1.16.1`): Promise-based HTTP client with interceptors, request/response transformation, and error handling

### Utilities & Helpers

- **lodash-es** (`^4.18.1`): Functional utility library for common operations (ES modules only for tree-shaking)

### Development & Tooling

- **ESLint 9** (`^9.39.4`): JavaScript linting with React-specific rules and best practices enforcement
- **@eslint/js** (`^9.39.4`): Official ESLint JavaScript configurations
- **eslint-plugin-react-hooks** (`^7.0.1`): Enforces the Rules of Hooks
- **eslint-plugin-react-refresh** (`^0.5.2`): Validates components for React Fast Refresh compatibility
- **globals** (`^17.4.0`): Global identifiers for ESLint environments
- **@types/react** (`^19.2.14`) and **@types/react-dom** (`^19.2.3`): TypeScript type definitions used by tooling and editors
- **Commitizen** (`^4.2.4`): Standardized commit message generation
- **cz-conventional-changelog** (`^3.3.0`): Commitizen adapter for the Conventional Commits spec
- **Node.js**: Runtime environment (v20+ recommended for latest features)

## Requirements

- **Node.js**: v20 or newer (v18 may work but is not recommended; v20+ ensures optimal performance with Vite 8 and React 19)
- **npm**: v10 or newer for latest dependency resolution and security patches
- **Git**: For cloning the repository and version control

## Getting Started

### Prerequisites Check

Verify your environment is ready:

```bash
node --version  # Should be v20.x.x or higher
npm --version   # Should be v10.x.x or higher
```

### Clone the Repository

```bash
git clone <your-repository-url>
cd student-behavior-dashboard
```

### Install Dependencies

```bash
npm install
```

This installs all dependencies listed in `package.json` into the `node_modules/` folder. This step is required before running any npm scripts.

### Environment Configuration

The application uses environment variables for configuration. Create a `.env.local` file in the project root:

```bash
touch .env.local
```

**Environment Variables** (copy the relevant ones to `.env.local`):

| Variable             | Purpose                                          | Example Value |
| -------------------- | ------------------------------------------------ | ------------- |
| `VITE_FILE_BASE_URL` | Client-side base URL for assets and file serving | `/files`      |

**Example `.env.local`**:

```env
VITE_FILE_BASE_URL=/files
```

**Important Notes**:

- `VITE_FILE_BASE_URL`: Controls where the app expects to find file and image assets
- Only variables prefixed with `VITE_` are exposed to the frontend bundle by Vite
- **Security**: Never commit `.env.local`, `.env`, or any files containing tokens, credentials, or secrets to version control

## Running Locally

Start the Vite development server:

```bash
npm run dev
```

**Expected output:**

```
VITE v8.0.4  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

The app runs at `http://localhost:5173` with hot module replacement (HMR). Any code changes automatically refresh the browser.

### Troubleshooting Local Development

| Issue                       | Solution                                                     |
| --------------------------- | ------------------------------------------------------------ |
| Port 5173 already in use    | Change port: `npm run dev -- --port 5174`                    |
| `.env.local` not being read | Restart the dev server after modifying environment variables |

## Available Scripts

The following npm scripts are defined in `package.json`:

| Command           | Description                                                                                        | When to Use                                 |
| ----------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `npm run dev`     | Start the Vite development server with hot module replacement (HMR) on `http://localhost:5173`     | Local development                           |
| `npm run build`   | Create an optimized production build in the `dist/` directory via `vite build`                     | Before committing, to verify it compiles    |
| `npm run preview` | Serve the production build (`dist/`) locally at `http://localhost:4173` via `vite preview`         | After building, to verify production output |
| `npm run lint`    | Run ESLint over the entire project (`eslint .`) to check for style violations and potential errors | Before opening a PR                         |

### Testing & Verification

Currently, there is **no test runner** configured (`npm test` does not exist). Until a testing framework is added, use the following for verification:

```bash
# Lint code for errors and style issues
npm run lint

# Build the bundle to check for compilation errors
npm run build

# Preview the build locally
npm run preview
```

**Future testing setup** (when added): Preferred frameworks are Vitest or Vitest + Playwright for unit and integration tests. Test files should be colocated with source files using the naming convention `*.test.jsx` or `*.test.js`.

## Project Structure

```
student-behavior-dashboard/
├── public/                     # Static assets (images, icons, etc.)
│   ├── images/
│   ├── icons/
│   └── favicons/
│
├── src/
│   ├── app/
│   │   └── router/
│   │       └── AppRouter.jsx   # Route definitions, authentication guards, and layout wrapping
│   │
│   ├── layouts/                # Reusable page wrapper components
│   │   ├── AuthLayout.jsx      # Login/registration pages layout
│   │   └── DashboardLayout.jsx # Main app layout with sidebar, header, footer
│   │
│   ├── mocks/                  # Mock data for development and offline testing
│   │   ├── authData.mock.js
│   │   ├── behaviorRules.mock.js
│   │   ├── clustering.mock.js
│   │   ├── currentUser.mock.js
│   │   ├── currentUserData.js
│   │   ├── dashboard.mock.js
│   │   ├── help.mock.js
│   │   ├── settings.mock.js
│   │   └── student.mock.js
│   │
│   ├── pages/                  # Route-level pages and feature-specific components
│   │   ├── auth/               # Authentication pages
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── components/
│   │   │       ├── AuthLoginIllustration.jsx
│   │   │       ├── LoginFormCard.jsx
│   │   │       ├── LoginInput.jsx
│   │   │       └── LoginPageShell.jsx
│   │   │
│   │   ├── dashboard/          # Main dashboard page
│   │   │   ├── DashboardPage.jsx
│   │   │   └── components/
│   │   │       ├── AIAnalysisResults.jsx
│   │   │       ├── AIUploadCard.jsx
│   │   │       ├── DashboardComponents.jsx
│   │   │       └── StudentAcademicCard.jsx
│   │   │
│   │   ├── students/           # Student profiles and listings
│   │   │   ├── StudentProfilePage.jsx
│   │   │   ├── studentProfile.utils.js
│   │   │   └── components/
│   │   │
│   │   ├── behavior-management/ # Behavior rules CRUD
│   │   │   ├── BehaviorManagementPage.jsx
│   │   │   └── components/
│   │   │       ├── BehaviorEditorPanel.jsx
│   │   │       ├── BehaviorFormField.jsx
│   │   │       ├── BehaviorRuleCard.jsx
│   │   │       ├── BehaviorRuleForm.jsx
│   │   │       ├── BehaviorRulesList.jsx
│   │   │       └── ToggleField.jsx
│   │   │
│   │   ├── clustering/         # Student clustering analysis
│   │   │   ├── StudentClusteringPage.jsx
│   │   │   └── components/
│   │   │       ├── ClusterDetailsPanel.jsx
│   │   │       ├── ClusterFilters.jsx
│   │   │       ├── ClusterPageHeader.jsx
│   │   │       ├── ClusterReportModal.jsx
│   │   │       ├── ClusterScatterPanel.jsx
│   │   │       ├── ClusterSummaryCard.jsx
│   │   │       ├── ClusterSummaryList.jsx
│   │   │       ├── ClusterTablePanel.jsx
│   │   │       ├── ClusterUi.jsx
│   │   │       ├── ClusterViewTabs.jsx
│   │   │       └── GenerateReportButton.jsx
│   │   │
│   │   ├── settings/           # User account and application settings
│   │   │   ├── SettingsPage.jsx
│   │   │   └── components/
│   │   │       ├── ChangePasswordForm.jsx
│   │   │       ├── DeleteAccountSection.jsx
│   │   │       ├── PasswordSection.jsx
│   │   │       ├── ProfileInfoSection.jsx
│   │   │       └── ProfilePictureSection.jsx
│   │   │
│   │   └── help/               # Help center and FAQ
│   │       ├── HelpPage.jsx
│   │       └── components/
│   │           ├── FaqAccordion.jsx
│   │           ├── HelpFooter.jsx
│   │           ├── HelpHero.jsx
│   │           ├── HelpSearchBar.jsx
│   │           └── HelpUI.jsx
│   │
│   ├── services/               # API service modules and HTTP configuration
│   │   ├── axiosConfig.js      # Axios HTTP client with interceptors for auth and errors
│   │   ├── authService.js      # Login, registration, token management
│   │   ├── studentService.js   # Student data fetching and updates
│   │   ├── dashboardService.js # Dashboard metrics and aggregations
│   │   ├── behaviorService.js  # Behavior rule CRUD operations
│   │   ├── clusteringService.js # Student clustering analysis API calls
│   │   ├── clustering.constants.js # Constants for clustering features
│   │   ├── settingsService.js  # User settings and account management
│   │   └── currentUserService.js # Current user profile and role info
│   │
│   ├── utils/                  # Shared utility functions
│   │   └── auth.js             # JWT token parsing, role extraction, local storage helpers
│   │
│   ├── App.jsx                 # Root component that wraps the router
│   ├── main.jsx                # Entry point that mounts App to the DOM
│   └── index.css               # Global styles (Tailwind imports, reset)
│
├── index.html                  # HTML template for Vite
├── vite.config.js              # Vite build configuration (uses @vitejs/plugin-react and @tailwindcss/vite)
├── eslint.config.js            # ESLint flat config (v9) with React Hooks and React Refresh plugins
├── package.json                # Dependencies, scripts, and Commitizen config
├── package-lock.json           # Locked dependency versions
│
├── README.md                   # This file
└── LICENSE                     # Creative Commons CC BY-ND 4.0 license
```

### Key Directory Explanations

- **`src/pages/`**: Each feature has its own directory with a main page component and a `components/` subdirectory for UI components
- **`src/services/`**: All API communication happens through service modules; `axiosConfig.js` configures the HTTP client globally
- **`src/utils/`**: Shared utilities like token parsing and authentication helpers
- **`public/`**: Static assets are served as-is without processing

## API Integration

### HTTP Client Setup

All frontend API calls go through `src/services/axiosConfig.js`, which creates a pre-configured Axios instance with:

- **Base URL**: `"/api"`
- **Automatic JWT Authentication**: Bearer token automatically attached from local storage
- **Content-Type Handling**: Automatically sets `application/json` or `multipart/form-data` based on request payload
- **Interceptors**:
  - Request: Adds authorization header, sets content type
  - Response: Handles 401 errors with automatic logout and redirect to login
  - Error: Formats error messages for consistent error handling

**Usage Example**:

```javascript
import axiosInstance from "../services/axiosConfig.js";

// GET request
const students = await axiosInstance.get("/students");

// POST request with JSON
const response = await axiosInstance.post("/behavior-rules", {
  name: "Fighting",
  severity: "high",
});

// POST request with FormData (for file uploads)
const formData = new FormData();
formData.append("file", file);
formData.append("studentId", "123");
const result = await axiosInstance.post("/uploads", formData);
```

### Backend API Specification

The backend API is expected to follow REST conventions. Example endpoints:

```
GET    /api/students              # List all students
GET    /api/students/{id}         # Get student detail
POST   /api/students              # Create new student
PUT    /api/students/{id}         # Update student
DELETE /api/students/{id}         # Delete student

GET    /api/behavior-rules        # List behavior rules
POST   /api/behavior-rules        # Create rule
PUT    /api/behavior-rules/{id}   # Update rule
DELETE /api/behavior-rules/{id}   # Delete rule

GET    /api/clusters              # Clustering analysis results
POST   /api/clusters/analyze      # Run clustering analysis
GET    /api/clusters/{id}/report  # Generate cluster report

GET    /api/auth/user             # Get current user profile
POST   /api/auth/login            # User login (returns JWT)
POST   /api/auth/register         # User registration
POST   /api/auth/refresh          # Refresh JWT token
POST   /api/auth/logout           # User logout
```

_Note: Actual endpoints depend on your backend implementation. Adjust accordingly._

## Security & Best Practices

### Authentication & Secrets Management

- **Never commit secrets**: Keep `.env.local`, `.env`, credentials, API keys, and tokens out of version control
- **Use environment variables**: All sensitive configuration should be in `.env.local`
- **JWT Token Storage**: Tokens are stored in browser localStorage and automatically attached to API requests by `axiosConfig.js`
- **Token Refresh**: Implement token refresh logic in the backend; the frontend handles 401 responses with automatic redirect to login

### API Security

- **Centralized Configuration**: All API calls go through `src/services/axiosConfig.js`; never hardcode endpoints in components

### Data Protection

- **Student Data**: All student behavioral, attendance, and academic records should be treated as sensitive
- **User Roles**: Implement role-based access control (RBAC) to ensure users only see data they're authorized to access
- **File Uploads**: Validate file types and sizes on both frontend and backend; scan for malware before storing
- **Profile Pictures**: Store in a secure location; consider CDN/cloud storage instead of the app filesystem

### Development Environment

- **Mock Data**: The mock data in `src/mocks/` is for development only; do not use production data in mocks
- **Debugging**: Avoid logging sensitive information (tokens, passwords, student records) to the browser console

## Development Guidelines

### Code Style & Conventions

#### JavaScript / JSX

- **Module System**: Use ES6 `import`/`export` syntax (the project is `"type": "module"`); never use CommonJS `require()` in new code
- **Component Syntax**: Use function components with React Hooks; class components are not used
- **Indentation**: 2 spaces (enforced by ESLint)
- **Quotes**: Double quotes for strings and JSX attribute values
- **Semicolons**: Always include semicolons at the end of statements
- **File Naming**:
  - Components: **PascalCase** (e.g., `StudentProfilePage.jsx`, `BehaviorRuleCard.jsx`)
  - Services/Utils: **camelCase** (e.g., `authService.js`, `studentProfile.utils.js`)
  - Constants: **UPPER_SNAKE_CASE** identifiers in files like `clustering.constants.js`

#### JSX Best Practices

```jsx
// Good: Function component with hooks
export function StudentCard({ student }) {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div className="card">
      <h3 className="text-lg font-bold">{student.name}</h3>
      <p className="text-gray-600">{student.grade}</p>
    </div>
  );
}

// Bad: Class component or inline styles
class StudentCard extends React.Component {
  // ...
}
```

#### Component Organization

- Keep components focused on a single responsibility
- Feature-specific UI stays in that feature's `components/` directory
- Only move components to shared/reusable locations if used across 2+ features
- Colocate related files: component, styles, utilities, tests

**Example structure for a feature**:

```
src/pages/behavior-management/
├── BehaviorManagementPage.jsx    # Main page component
├── components/
│   ├── BehaviorRuleCard.jsx
│   ├── BehaviorRuleForm.jsx
│   └── BehaviorRulesList.jsx
└── behaviorManagement.utils.js   # Feature-specific utilities
```

### Routing & Navigation

- Routes are defined in `src/app/router/AppRouter.jsx`
- Use `<Link>` from React Router for client-side navigation (not `<a>` tags)
- Protect routes with authentication guards in the router
- Lazy-load page components for better performance:

```jsx
import { lazy, Suspense } from "react";
const StudentProfilePage = lazy(() => import("../pages/StudentProfilePage"));

// In route config:
<Route
  path="/students/:id"
  element={
    <Suspense fallback={<LoadingSpinner />}>
      <StudentProfilePage />
    </Suspense>
  }
/>;
```

### Form Handling

- Use **Formik** for form state management and **Yup** for validation
- Never manage complex form state with `useState` alone
- Example form structure:

```jsx
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().min(8).required("Required"),
});

export function LoginForm() {
  const handleSubmit = async (values, { setSubmitting }) => {
    await authService.login(values);
    setSubmitting(false);
  };

  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <Field name="email" as={LoginInput} />
          <ErrorMessage name="email" component="div" />
          <button type="submit" disabled={isSubmitting}>
            Login
          </button>
        </Form>
      )}
    </Formik>
  );
}
```

### Data Fetching & API Integration

- Use service modules (in `src/services/`) for all API calls
- Never make fetch/axios calls directly in components; use service modules or custom hooks
- Handle loading, error, and success states in components:

```jsx
import studentService from "../services/studentService";

export function StudentList() {
  const [students, setStudents] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    studentService
      .getStudents()
      .then((data) => setStudents(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  return <StudentGrid students={students} />;
}
```

### Styling with Tailwind CSS

- Use Tailwind utility classes; avoid inline styles or CSS-in-JS
- Tailwind CSS 4 is wired up via the official `@tailwindcss/vite` plugin in `vite.config.js`; configuration lives in `src/index.css` using the `@import "tailwindcss";` directive (no `tailwind.config.js` is required by default in v4)
- Responsive design: Use Tailwind breakpoints (`sm:`, `md:`, `lg:`, `xl:`)
- Dark mode: Not currently implemented but structure is ready if needed
- Custom theme values: Defined inline in CSS via the `@theme` directive; never hardcode color values in components

**Example**:

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
  <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
    <h3 className="text-lg font-semibold text-gray-900">Title</h3>
    <p className="text-sm text-gray-600 mt-2">Description</p>
  </div>
</div>
```

### Linting

- ESLint 9 uses the flat config format in `eslint.config.js`
- Configured plugins:
  - `@eslint/js` – core JavaScript rules
  - `eslint-plugin-react-hooks` – enforces the Rules of Hooks
  - `eslint-plugin-react-refresh` – validates components for Fast Refresh compatibility
  - `globals` – provides browser/node global identifiers
- Run lint across the whole repo with: `npm run lint`

### Testing

**Current Status**: No test framework is configured.

**When tests are added**, follow these guidelines:

- Use **Vitest** for unit tests or **Vitest + Playwright** for integration tests
- Test files should be colocated: `ComponentName.test.jsx` or `service.test.js`
- Cover:
  - Component rendering and user interactions
  - Form validation with Formik
  - API service behavior and error handling
  - Page-level user flows
- Aim for >80% code coverage on services and utils

### Commit Messages

Commitizen is configured with the `cz-conventional-changelog` adapter (see the `config.commitizen` block in `package.json`).

Follow the **Conventional Commits** format:

```
<type>(<scope>): <subject>

<body (optional)>

<footer (optional)>
```

**Types**: `feat`, `fix`, `refactor`, `docs`, `style`, `test`, `chore`
**Scope**: Feature name or module (e.g., `students`, `behavior-management`, `auth`, `api`)
**Subject**: Imperative, present tense, lowercase, no period

**Examples**:

```
feat(students): add student profile notes panel
fix(auth): handle JWT expiration correctly
refactor(api): simplify error handling in axiosConfig
docs(README): clarify environment variables
```

Use Commitizen for interactive commit creation:

```bash
npx cz
```

### Pre-Commit Checklist

Before opening a pull request:

1. **Lint**: `npm run lint` (must pass with no errors)
2. **Build**: `npm run build` (must succeed)
3. **Test Locally**: `npm run dev` or `npm run preview`
4. **Code Review**: Self-review your changes
5. **Commit Messages**: Follow Conventional Commits format
6. **Documentation**: Update comments/README if needed

## Troubleshooting

### Common Development Issues

#### Issue: Dependencies fail to install

**Solution**:

```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### Issue: Environment variables are not loaded

**Solution**:

- Ensure `.env.local` exists in the project root (not in `src/`)
- Restart the dev server after creating/modifying `.env.local`
- Verify variable names start with `VITE_` for frontend access
- Check `.gitignore` includes `.env.local` to prevent accidental commits

#### Issue: Port 5173 is already in use

**Solution**:

```bash
npm run dev -- --port 5174
```

#### Issue: Build fails with linting errors

**Solution**:

```bash
npm run lint -- --fix  # Auto-fix simple issues
npm run lint           # Review remaining errors
```

Fix any errors shown and commit the changes.

### Performance Optimization

- **Bundle Size**: Run `npm run build` and check the output size; consider code splitting with lazy loading
- **Slow API Calls**: Profile with browser DevTools; consider caching or optimistic updates
- **Image Optimization**: Use modern formats (WebP); serve smaller images on mobile via `srcset`

### Browser Compatibility

- **Target**: Modern browsers (Chrome, Firefox, Safari, Edge — latest 2 versions)
- **Not Supported**: Internet Explorer 11 and older
- **Testing**: Use browser DevTools to test responsive behavior

## Contributing

### Contribution Workflow

1. **Fork or clone** the repository
2. **Create a feature branch**: `git checkout -b feat/feature-name`
3. **Make changes** following Development Guidelines
4. **Run linting & build**: `npm run lint && npm run build`
5. **Commit with Conventional Commits**: `npx cz`
6. **Push** your branch and open a pull request
7. **Address code review** feedback
8. **Merge** after approval

### Pull Request Template

```markdown
## Description

Brief description of the changes.

## Type of Change

- [ ] Bug fix (fixes existing issue)
- [ ] New feature (adds functionality)
- [ ] Refactor (improves code structure without changing functionality)
- [ ] Documentation update

## Related Issue(s)

Fixes #(issue number)

## How to Test

Steps to verify the changes work correctly.

## Screenshots (if applicable)

Add UI changes here.

## Checklist

- [ ] Code follows project style guidelines
- [ ] Linting passes: `npm run lint`
- [ ] Build succeeds: `npm run build`
- [ ] Changes are well-commented
- [ ] Documentation updated
```

### Code Review Criteria

Reviews evaluate:

- **Correctness**: Does the code work as intended?
- **Style**: Does it follow project conventions?
- **Performance**: Are there any unnecessary re-renders or inefficient queries?
- **Security**: Are there any security vulnerabilities?
- **Tests**: Is behavior tested (future requirement)?
- **Documentation**: Are complex sections documented?

## Support

### Reporting Bugs

When reporting a bug, include:

- **Title**: Clear summary of the issue
- **Description**: Steps to reproduce, expected vs actual behavior
- **Environment**: Node version, OS, browser, etc.
- **Screenshots**: Visual issues should include screenshots

### Feature Requests

When suggesting a feature, include:

- **Title**: Clear description of feature
- **Use Case**: Why this feature is needed
- **Proposed Solution**: How it should work
- **Alternatives**: Other approaches considered

## License

This project is licensed under the **Creative Commons Attribution-NoDerivatives 4.0 International License** (CC BY-ND 4.0).

### License Terms

- ✅ **You may**: Share the work and provide attribution
- ❌ **You may not**: Modify, transform, or build upon this work
- ❌ **You may not**: Use this work for commercial purposes without explicit permission

For full license details, see the [LICENSE](LICENSE) file.
