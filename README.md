# Stock Management System - Frontend Only Demo

A fully functional stock management application that runs entirely in the browser without requiring a backend server or database. All data is stored in the browser's localStorage, making it perfect for demos, prototypes, and learning purposes.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-61dafb.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🌟 Features

### Complete Stock Management System

- **Dashboard Analytics** - Real-time KPIs showing total sales, purchases, and profit calculations
- **Interactive Charts** - Visual representation of sales and purchase trends
- **Product Management** - Full CRUD operations for products with category and brand associations
- **Purchase Management** - Record supplier purchases with automatic stock increment
- **Sales Management** - Track sales with automatic stock decrement and validation
- **Firm Management** - Manage supplier information
- **Brand Management** - Organize products by brands
- **Category Management** - Categorize products for better organization

### Pre-loaded Demo Data

- **3 Categories**: Electronics, Clothing, Food & Beverages
- **5 Brands**: Samsung, Apple, Nike, Adidas, Coca-Cola
- **3 Firms**: Tech Wholesale Inc., Fashion Distributors, Global Suppliers Co.
- **8 Products**: Various products across different categories
- **7 Purchases**: Sample purchase transactions
- **8 Sales**: Sample sales transactions

### Technical Features

- ✅ No backend or database required
- ✅ All data persists in browser localStorage
- ✅ Automatic stock quantity calculations
- ✅ Real-time profit/loss calculations
- ✅ Form validation with Yup
- ✅ Responsive Material-UI design
- ✅ Redux state management with persistence
- ✅ Toast notifications for user feedback
- ✅ Protected routes with authentication
- ✅ Data tables with sorting and pagination

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download this folder**

   ```bash
   cd stock-app-frontend-only
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the application**

   ```bash
   npm start
   ```

4. **Open your browser**
   The app will automatically open at [http://localhost:3000](http://localhost:3000)

## 🔐 Login Credentials

The application uses a mock authentication system. Use these credentials to login:

```
Email: example@example.com
Password: TestPass123!
```

**Note**: These credentials are hardcoded for demo purposes. In a production environment, you would integrate with a real authentication system.

## 📖 How to Use

### First Time Setup

1. Open the application in your browser
2. You'll see the login page with credentials displayed
3. Enter the demo credentials and click "Login"
4. You'll be redirected to the dashboard

### Dashboard

- View total sales, purchases, and profit at a glance
- Interactive charts show sales and purchase trends over time
- All calculations are done in real-time based on your data

### Managing Products

1. Navigate to "Products" from the sidebar
2. Click "New Product" to add a product
3. Fill in the product name, select category and brand
4. Products start with 0 stock quantity
5. Edit or delete products using the action buttons

### Recording Purchases

1. Navigate to "Purchases" from the sidebar
2. Click "New Purchase" to record a purchase
3. Select firm (supplier), product, brand
4. Enter quantity and price per unit
5. Amount is calculated automatically (quantity × price)
6. Product stock increases automatically

### Recording Sales

1. Navigate to "Sales" from the sidebar
2. Click "New Sale" to record a sale
3. Select product and brand
4. Enter quantity and price per unit
5. Amount is calculated automatically
6. System validates stock availability
7. Product stock decreases automatically

### Managing Firms, Brands, and Categories

- Navigate to respective pages from the sidebar
- Add, edit, or delete items as needed
- These are used to organize your products and transactions

## 🏗️ Project Structure

```
stock-app-frontend-only/
├── public/
│   ├── index.html
│   └── robots.txt
├── src/
│   ├── app/
│   │   └── store.js              # Redux store configuration
│   ├── components/
│   │   ├── BrandModal.jsx        # Brand create/edit modal
│   │   ├── CategoryModal.jsx     # Category create/edit modal
│   │   ├── FirmModal.jsx         # Firm create/edit modal
│   │   ├── MenuListItems.jsx     # Sidebar navigation menu
│   │   ├── ProductModal.jsx      # Product create/edit modal
│   │   ├── PurchaseModal.jsx     # Purchase create/edit modal
│   │   └── SaleModal.jsx         # Sale create/edit modal
│   ├── features/
│   │   ├── authSlice.js          # Authentication state management
│   │   └── stockSlice.js         # Stock data state management
│   ├── helper/
│   │   └── ToastNotify.js        # Toast notification helpers
│   ├── pages/
│   │   ├── Brands.jsx            # Brands page
│   │   ├── Categories.jsx        # Categories page
│   │   ├── Dashboard.jsx         # Main dashboard layout
│   │   ├── Firms.jsx             # Firms page
│   │   ├── Home.jsx              # Dashboard home with KPIs
│   │   ├── Login.jsx             # Login page
│   │   ├── Products.jsx          # Products page
│   │   ├── Purchases.jsx         # Purchases page
│   │   └── Sales.jsx             # Sales page
│   ├── router/
│   │   ├── AppRouter.jsx         # Main routing configuration
│   │   └── PrivateRouter.jsx     # Protected route wrapper
│   ├── service/
│   │   ├── useAuthCalls.js       # Authentication service hook
│   │   └── useStockCalls.js      # Stock operations service hook
│   ├── utils/
│   │   └── mockData.js           # Mock data initialization
│   ├── App.js                    # Main app component
│   ├── index.js                  # App entry point
│   └── index.css                 # Global styles
├── .gitignore
├── package.json
├── README.md
└── tailwind.config.js
```

## 🛠️ Technology Stack

### Core

- **React 18.2.0** - UI library
- **React Router v6** - Client-side routing
- **Redux Toolkit** - State management
- **Redux Persist** - State persistence in localStorage

### UI Components

- **Material-UI (MUI)** - Component library
- **MUI Data Grid** - Advanced data tables
- **MUI Icons** - Icon library
- **Recharts** - Chart library for data visualization

### Form Management

- **Formik** - Form handling
- **Yup** - Form validation

### Notifications

- **React Toastify** - Toast notifications

## 💾 Data Persistence

All data is stored in the browser's localStorage under the key `stockAppData`. This includes:

- Categories
- Brands
- Firms
- Products
- Purchases
- Sales

### Data Structure

```javascript
{
  categories: [{ _id, name, createdAt }],
  brands: [{ _id, name, image, createdAt }],
  firms: [{ _id, name, phone, address, image, createdAt }],
  products: [{ _id, categoryId, brandId, name, quantity, createdAt }],
  purchases: [{ _id, userId, firmId, brandId, productId, quantity, price, amount, createdAt }],
  sales: [{ _id, userId, brandId, productId, quantity, price, amount, createdAt }]
}
```

### Resetting Data

To reset all data to the initial demo state:

1. Open browser DevTools (F12)
2. Go to Application/Storage tab
3. Find localStorage
4. Delete the `stockAppData` key
5. Refresh the page

## 🔄 How It Works

### Stock Management Logic

**Purchases (Buying from Suppliers)**

- When you create a purchase, the product's stock quantity increases
- Formula: `new_stock = current_stock + purchase_quantity`
- Purchase amount is calculated: `amount = quantity × price`

**Sales (Selling to Customers)**

- When you create a sale, the product's stock quantity decreases
- System validates that sufficient stock is available
- Formula: `new_stock = current_stock - sale_quantity`
- Sale amount is calculated: `amount = quantity × price`

**Profit Calculation**

- Total Sales: Sum of all sale amounts
- Total Purchases: Sum of all purchase amounts
- Profit: `Total Sales - Total Purchases`

### Authentication Flow

1. User enters credentials on login page
2. System checks if credentials match demo credentials
3. On success, user data is stored in Redux state
4. Redux Persist saves auth state to localStorage
5. User is redirected to dashboard
6. Protected routes check for authenticated user
7. On logout, auth state is cleared

## 📱 Responsive Design

The application is fully responsive and works on:

- Desktop computers
- Tablets
- Mobile phones

The sidebar navigation collapses to a hamburger menu on smaller screens.

## 🎨 Customization

### Changing Demo Credentials

Edit `src/service/useAuthCalls.js`:

```javascript
if (
  userInfo.email === "your@email.com" &&
  userInfo.password === "YourPassword"
) {
  // ...
}
```

### Modifying Initial Data

Edit `src/utils/mockData.js` to change the pre-loaded demo data.

### Styling

The app uses Material-UI theming. Modify the theme in `src/App.js`:

```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // Change primary color
    },
    secondary: {
      main: "#f5f5f5", // Change secondary color
    },
  },
});
```

## 🐛 Troubleshooting

### Data Not Persisting

- Check if localStorage is enabled in your browser
- Check browser privacy settings
- Try clearing localStorage and refreshing

### Charts Not Displaying

- Ensure you have sales and purchase data
- Check browser console for errors
- Verify recharts is installed: `npm list recharts`

### Login Not Working

- Verify you're using the correct credentials
- Check browser console for errors
- Clear localStorage and try again

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Deploy to Static Hosting

The app can be deployed to any static hosting service:

**Netlify**

```bash
npm run build
# Drag and drop the build folder to Netlify
```

**Vercel**

```bash
npm run build
vercel --prod
```

**GitHub Pages**

```bash
npm install --save-dev gh-pages
# Add to package.json:
# "homepage": "https://yourusername.github.io/stock-app"
# "predeploy": "npm run build"
# "deploy": "gh-pages -d build"
npm run deploy
```

## 📝 Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🔒 Security Notes

This is a **demo application** and should not be used in production without proper security measures:

- ❌ No real authentication
- ❌ No data encryption
- ❌ No server-side validation
- ❌ No user management
- ❌ Data stored in plain text in localStorage

For production use, integrate with:

- Real authentication system (JWT, OAuth, etc.)
- Backend API with proper validation
- Database for persistent storage
- User role management
- Data encryption
- HTTPS

## 🎯 Use Cases

This frontend-only version is perfect for:

- **Demos and Presentations** - Show functionality without backend setup
- **Prototyping** - Quickly test UI/UX concepts
- **Learning** - Study React, Redux, and Material-UI
- **Offline Use** - Works without internet connection
- **Client Previews** - Let clients test features before backend development
- **Training** - Teach stock management concepts

## 🤝 Contributing

This is a demo project, but suggestions and improvements are welcome!

## 📄 License

MIT License - Feel free to use this project for learning and demo purposes.

## 🙏 Acknowledgments

- Material-UI for the excellent component library
- Recharts for beautiful charts
- Redux Toolkit for simplified state management
- React community for amazing tools and libraries

## 📞 Support

For questions or issues:

1. Check this README thoroughly
2. Review the code comments
3. Check browser console for errors
4. Verify all dependencies are installed

## 🔮 Future Enhancements

Potential features for future versions:

- Export data to CSV/Excel
- Import data from files
- Print reports
- Advanced filtering and search
- Multi-user support (with backend)
- Inventory alerts (low stock warnings)
- Barcode scanning
- Invoice generation
- Email notifications
- Advanced analytics and reports

## Looking For The Backend?
Checkout the full-stack repository here at https://github.com/niluse/stock-app-fs

---

**Happy Stock Managing! 📦**

Made with ❤️ using React and Material-UI
