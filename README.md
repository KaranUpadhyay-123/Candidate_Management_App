# Candidate Manager

A modern Next.js application for managing candidates with full CRUD functionality, clean architecture, and professional UI.

## Features

✅ **List Candidates** - Display all candidates with name, email, and role
✅ **Add Candidate** - Form with comprehensive validation
✅ **Delete Candidate** - Remove candidates with confirmation
✅ **Form Validation** - Client-side and server-side validation
✅ **Error Handling** - User-friendly error messages
✅ **Responsive Design** - Works on desktop and mobile
✅ **Clean Code** - Reusable components and proper TypeScript types

## Project Structure

```
app/
├── layout.tsx              # Root layout
├── page.tsx                # Main candidate management page
├── api/
│   └── candidates/
│       └── route.ts        # API endpoints for CRUD operations
├── globals.css             # Global styles
└── next.config.mjs         # Next.js configuration

components/
├── candidate-form.tsx      # Form to add new candidates
├── candidate-list.tsx      # List container component
├── candidate-item.tsx      # Individual candidate item
└── ui/                     # Shadcn UI components

lib/
├── types.ts               # TypeScript type definitions
└── validation.ts          # Form validation logic
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/candidate-manager.git
cd candidate-manager
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: React hooks
- **API**: Next.js Route Handlers

## API Endpoints

### GET `/api/candidates`
Retrieve all candidates.

**Response:**
```json
[
  {
    "id": "1",
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "role": "Frontend Developer"
  }
]
```

### POST `/api/candidates`
Add a new candidate.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Backend Developer"
}
```

**Response:** (201 Created)
```json
{
  "id": "1234567890",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Backend Developer"
}
```

### DELETE `/api/candidates?id={id}`
Delete a candidate by ID.

**Response:** (200 OK)
```json
{
  "message": "Candidate deleted successfully"
}
```

## Validation Rules

- **Name**: Required, 2-100 characters
- **Email**: Required, valid email format (xxx@xxx.xxx)
- **Role**: Required, must select from available options

## Features Demonstration

### 1. Clean Component Structure
- `CandidateForm` - Handles form state and validation independently
- `CandidateList` - Container for managing candidate items
- `CandidateItem` - Reusable component for individual candidates
- Main `page.tsx` - Orchestrates data flow and API calls

### 2. Form Validation
- Client-side validation with immediate feedback
- Server-side validation for security
- Clear error messages for each field
- Success confirmation after adding candidate

### 3. Error Handling
- Try-catch blocks in all API calls
- User-friendly error messages
- Graceful fallbacks for edge cases
- Loading states for async operations

### 4. Type Safety
- Full TypeScript implementation
- Reusable types in `lib/types.ts`
- Type-safe API responses

## Customization

### Adding New Roles
Edit the options in `components/candidate-form.tsx`:
```tsx
<option value="Your Role">Your Role</option>
```

### Persisting Data
To use localStorage instead of in-memory storage:
1. Replace API calls in `app/page.tsx` with localStorage operations
2. Update `app/api/candidates/route.ts` to use a real database

## Deployment

### Deploy to Vercel
The easiest way to deploy is with [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import the repository in Vercel
3. Click "Deploy"

Learn more about [Next.js deployment](https://nextjs.org/docs/deployment).

### Deploy to Other Platforms
This is a standard Next.js app and can be deployed to:
- Netlify
- AWS Amplify
- DigitalOcean
- Any server supporting Node.js

## Code Quality Highlights

✅ **Reusable Components** - Each component has a single responsibility
✅ **Proper Form Handling** - State management without unnecessary re-renders
✅ **Error Handling** - Comprehensive error handling throughout
✅ **Type Safety** - Full TypeScript coverage
✅ **Accessibility** - Semantic HTML and proper labels
✅ **Performance** - Optimized rendering with proper dependency arrays
✅ **Best Practices** - Following Next.js and React conventions

## Future Enhancements

- Add candidate edit functionality
- Implement client-side filtering and sorting
- Add pagination for large candidate lists
- Integrate with a real database (Supabase, MongoDB, etc.)
- Add authentication and user management
- Implement candidate status tracking
- Add bulk operations (bulk delete, bulk import)

## License

MIT

## Contact

For questions or feedback, please reach out to the development team.
