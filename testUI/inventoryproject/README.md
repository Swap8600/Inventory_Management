# Inventory Management System

A modern, responsive inventory management frontend built with React.js and Tailwind CSS.

## Features

- 📊 **Dashboard** - Overview with key metrics and recent products
- 📦 **Inventory Management** - Complete product catalog with search and filtering
- ➕ **Add Products** - Comprehensive form for adding new products
- 🏷️ **Categories** - Manage product categories with color coding
- 📈 **Reports** - Generate inventory and sales reports
- ⚙️ **Settings** - User preferences and system configuration
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- 🎨 **Modern UI** - Clean, professional interface with Tailwind CSS

## Tech Stack

- **React.js** - Frontend framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Create React App** - Build tool and development server

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd inventoryproject
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (not recommended)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Sidebar.js      # Navigation sidebar
├── pages/              # Page components
│   ├── Dashboard.js    # Main dashboard
│   ├── Inventory.js    # Product inventory
│   ├── AddProduct.js   # Add new product form
│   ├── Categories.js   # Category management
│   ├── Reports.js      # Reports and analytics
│   └── Settings.js     # User settings
├── App.js              # Main app component with routing
├── index.js            # React entry point
└── index.css           # Global styles and Tailwind imports
```

## Features in Detail

### Dashboard
- Key performance indicators
- Recent products overview
- Quick action buttons
- Sales overview chart placeholder

### Inventory Management
- Product table with search and filtering
- Category-based filtering
- Sort by name, price, or stock
- Stock level indicators
- Action buttons for view, edit, and delete

### Add Product
- Comprehensive product form
- SKU auto-generation
- Category selection
- Image upload support
- Form validation

### Categories
- Visual category management
- Color-coded categories
- Product count per category
- Add, edit, and delete categories

### Reports
- Inventory summary
- Low stock alerts
- Sales reports
- Export functionality

### Settings
- User profile management
- Notification preferences
- Application preferences
- Security settings
- Data management

## Customization

### Styling
The project uses Tailwind CSS for styling. You can customize the design by:

1. Modifying `tailwind.config.js` for theme customization
2. Adding custom CSS classes in `src/index.css`
3. Using Tailwind utility classes directly in components

### Adding New Features
1. Create new components in the `src/components/` directory
2. Add new pages in the `src/pages/` directory
3. Update routing in `src/App.js`
4. Add navigation items in `src/components/Sidebar.js`

## API Integration

This is a frontend-only implementation with mock data. To integrate with a backend API:

1. Replace mock data with API calls
2. Add state management (Redux, Context API, etc.)
3. Implement proper error handling
4. Add loading states
5. Implement authentication

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please open an issue in the repository or contact the development team.

---

**Note**: This is a frontend demonstration. In a production environment, you would need to:
- Implement a backend API
- Add proper authentication and authorization
- Set up a database
- Add error handling and validation
- Implement real-time updates
- Add comprehensive testing 