# Personal Finance App

A modern, responsive personal finance tracking application built with Next.js, TypeScript, and Tailwind CSS. Track expenses, manage budgets, and gain insights into your spending habits.

## Features

### ✅ Implemented

- **Dashboard**: Overview of financial activity with key metrics
  - Total expenses, income, and net amount
  - Average daily spending
  - Interactive spending trend charts (line chart)
  - Category distribution (pie chart)
  - Recent transactions list

- **Transaction Management**
  - View all transactions with detailed information
  - Search and filter by merchant, description, or category
  - Sort by date or amount
  - Category-based organization with color coding
  - Location information for each transaction

- **CSV Import**
  - Upload CSV files to import transaction history
  - Preview transactions before import
  - Automatic category mapping
  - Support for standard bank/credit card CSV formats

- **Responsive Design**
  - Mobile-optimized interface
  - Desktop sidebar navigation
  - Mobile-friendly hamburger menu
  - Touch-friendly UI elements

### 🚧 Coming Soon

- **Budget Management**: Set category budgets and track spending
- **Account Management**: Connect multiple accounts
- **Advanced Insights**: Detailed analytics and reports
- **Plaid Integration**: Automatic bank syncing
- **Authentication**: User accounts with Supabase Auth
- **Data Persistence**: Save data to Supabase database

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **Recharts** - Data visualization library
- **date-fns** - Date manipulation

### Backend (Planned)
- **Supabase** - PostgreSQL database, authentication, and storage
- **Plaid API** - Bank account integration

### State Management
- **Zustand** - Lightweight state management
- **TanStack Query** - Server state management

### Forms & Validation
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **PapaParse** - CSV parsing

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Navigate to the project directory
```bash
cd personal-finance-app
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables (optional, for Supabase)
```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials
```

4. Run the development server
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
personal-finance-app/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Dashboard
│   ├── transactions/        # Transactions page
│   ├── budgets/             # Budgets page
│   ├── accounts/            # Accounts page
│   ├── insights/            # Insights page
│   ├── import/              # CSV import page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   ├── charts/              # Chart components
│   ├── Navigation.tsx       # Navigation component
│   └── CSVImport.tsx        # CSV import component
├── lib/                     # Utility functions
│   ├── api/                 # API clients
│   ├── utils/               # Helper functions
│   └── calculations/        # Financial calculations
├── types/                   # TypeScript type definitions
├── hooks/                   # Custom React hooks
├── stores/                  # Zustand stores
├── features/                # Feature-based modules
└── public/                  # Static files
    └── activity_dummy.csv   # Sample transaction data
```

## Features in Detail

### Dashboard
- **Key Metrics**: Total expenses, income, net amount, and average daily spending
- **Spending Trends**: Line chart showing daily expenses and income over the last 30 days
- **Category Distribution**: Pie chart showing spending breakdown by category
- **Top Categories**: List of highest spending categories with progress bars
- **Recent Transactions**: Quick view of the latest 10 transactions

### Transactions
- **Full Transaction List**: View all transactions with complete details
- **Search**: Find transactions by merchant, description, or category
- **Filter**: Filter by category
- **Sort**: Sort by date or amount
- **Rich Details**: View merchant, location, category, amount, and notes
- **Color Coding**: Categories have unique colors for easy identification

### CSV Import
- **File Upload**: Drag and drop or select CSV files
- **Preview**: Review transactions before importing
- **Automatic Mapping**: Automatically maps CSV columns to transaction fields
- **Category Detection**: Intelligently categorizes transactions
- **Format Support**: Works with standard bank and credit card CSV exports

### Design System
- **Clean & Minimal**: Professional, trustworthy aesthetic
- **Color Palette**:
  - Primary: Blue (#2563eb)
  - Success: Green (#10b981) for income
  - Danger: Red (#ef4444) for expenses
  - Muted: Gray tones for secondary elements
- **Typography**: Geist Sans for body text, Geist Mono for numbers
- **Components**: Consistent, reusable UI components
- **Dark Mode**: Supports system dark mode preference

## Dummy Data

The app includes sample transaction data (`activity_dummy.csv`) with:
- 50+ realistic transactions
- Multiple categories (Groceries, Restaurants, Gas, Entertainment, etc.)
- Location information (city, state, address)
- Date range: Last 4 months
- Mix of expenses and payments

## Development

### Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Key Files
- `app/page.tsx` - Main dashboard
- `lib/utils/csv-parser.ts` - CSV parsing logic
- `lib/calculations/analytics.ts` - Financial calculations
- `lib/utils/categories.ts` - Category definitions and mapping
- `components/ui/` - Reusable UI components

## Roadmap

### Phase 1 (Current - Complete!)
- ✅ Dashboard with metrics and charts
- ✅ Transaction list with search and filters
- ✅ CSV import functionality
- ✅ Responsive design
- ✅ Sample data integration

### Phase 2 (Next Steps)
- ⏳ Supabase integration
- ⏳ User authentication
- ⏳ Data persistence
- ⏳ Budget creation and tracking
- ⏳ Account management

### Phase 3 (Future)
- 🔮 Plaid bank integration
- 🔮 Recurring transaction detection
- 🔮 Advanced insights and reports
- 🔮 Export functionality
- 🔮 Net worth tracking
- 🔮 Bill reminders
- 🔮 Goal setting

## Deployment

### Vercel (Recommended)
The easiest way to deploy is using Vercel:

```bash
npm install -g vercel
vercel
```

### Manual Deployment
1. Build the production app
```bash
npm run build
```

2. Deploy the `.next` folder to your hosting provider

## Next Steps

To continue development:

1. **Set up Supabase** for data persistence:
   - Create a Supabase project at https://supabase.com
   - Run the database migrations (see `/lib/api/supabase.ts`)
   - Add your credentials to `.env.local`

2. **Implement Authentication**:
   - Add Supabase Auth
   - Create login/signup pages
   - Protect routes with middleware

3. **Add Budget Features**:
   - Budget creation form
   - Budget tracking logic
   - Budget vs. actual comparisons

4. **Integrate Plaid** for automatic bank syncing:
   - Sign up for Plaid at https://plaid.com
   - Implement Plaid Link
   - Create webhook handlers

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

---

Built with ❤️ using Next.js and TypeScript
