# 🌐 Modern Website | 現代化網站

A fully-functional modern website featuring responsive design, bilingual interface, and powerful RESTful API integration with support for multiple software services.

---

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Configuration](#configuration)
- [Security Features](#security-features)
- [Troubleshooting](#troubleshooting)

---

## ✨ Features

### Frontend
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- ✅ **Bilingual Interface** - Chinese (繁體中文) and English with instant language switching
- ✅ **Modern UI Design** - Beautiful gradients, smooth animations, and elegant card layouts
- ✅ **Fast Performance** - Pure Vanilla JavaScript without framework overhead
- ✅ **Smooth Navigation** - Smooth scrolling and intuitive user interface
- ✅ **Interactive Showcase** - Feature cards and integration showcase

### Backend
- ✅ **RESTful API** - Clean and well-documented API endpoints
- ✅ **CORS Support** - Cross-origin requests enabled for flexibility
- ✅ **Input Validation** - Server-side validation with string length limits
- ✅ **Error Handling** - Proper HTTP status codes and error responses
- ✅ **Service Integration** - Support for 9+ software integration services

### Security
- ✅ **Input Sanitization** - Removes potentially dangerous characters
- ✅ **Request Size Limits** - Prevents oversized input (10KB max)
- ✅ **Error Handling** - Safe error messages without sensitive info leakage
- ✅ **CORS Configuration** - Secure cross-origin resource sharing

---

## 📁 Project Structure

```
web架設/
├── public/                    # Frontend static files
│   ├── css/
│   │   └── style.css         # Main stylesheet with responsive design
│   ├── js/
│   │   └── app.js            # Frontend logic, API calls, language management
│   └── index.html            # Main HTML file (bilingual)
├── server.js                 # Express.js backend server
├── package.json              # Project dependencies and metadata
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation (this file)
```

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Gradients, animations, flexbox, grid layout
- **Vanilla JavaScript** - No external dependencies, lightweight and fast
- **LocalStorage** - For language preference persistence

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Fast and minimal web application framework
- **CORS** - Cross-Origin Resource Sharing middleware
- **Body-Parser** - JSON request parsing middleware

### Tools
- **npm** - Node Package Manager
- **Git** - Version control

---

## 📦 Installation

### Prerequisites
- Node.js v14+ (v18.19.0 recommended)
- npm v6+ (v10.2.3 or higher)
- Windows, macOS, or Linux

### Steps

1. **Clone or download the project:**
   ```bash
   cd "p:\robert\cod\web架設"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

   This will install:
   - `express` - Web framework
   - `cors` - CORS middleware
   - `body-parser` - Request parsing

3. **Start the server:**
   ```bash
   npm start
   ```

   You should see:
   ```
   🌐 Server running at http://localhost:3000
   📱 Open your browser and visit: http://localhost:3000
   ```

4. **Open in browser:**
   - Navigate to: `http://localhost:3000`

---

## 🚀 Usage

### Accessing the Website

1. **Homepage** - http://localhost:3000
   - Beautiful hero section with call-to-action
   - Responsive navigation bar

2. **Navigation Menu**
   - **Home / 首頁** - Main landing page
   - **Features / 功能** - Key features showcase
   - **Integrations / 整合** - Available software integrations
   - **Contact / 聯繫** - Footer contact section

3. **Language Switching**
   - Click the 🌍 button in the top-right corner
   - Toggle between English (EN) and Chinese (中文)
   - Language preference is saved in browser

4. **Service Connection Test**
   - Navigate to "Test API Connection" section
   - Select a service from the dropdown
   - Click "Connect" to test the connection
   - View the response with connection details

---

## 🔌 API Endpoints

### 1. GET `/api/status`
Check the service health and uptime status.

**Request:**
```bash
curl http://localhost:3000/api/status
```

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "running",
    "uptime": 12345,
    "timestamp": "2024-01-16T10:30:00.000Z"
  }
}
```

---

### 2. GET `/api/integrations`
Retrieve the list of available software integrations.

**Request:**
```bash
curl http://localhost:3000/api/integrations
```

**Response:**
```json
{
  "success": true,
  "count": 9,
  "data": [
    {
      "id": 1,
      "name": "MySQL",
      "category": "Database",
      "description": "Relational database integration"
    },
    {
      "id": 2,
      "name": "PostgreSQL",
      "category": "Database",
      "description": "Advanced relational database"
    },
    // ... more integrations
  ]
}
```

**Available Categories:**
- Database: MySQL, PostgreSQL
- API Services: REST API, GraphQL
- Cloud Storage: AWS, Azure, Google Cloud
- Message Queue: RabbitMQ, Kafka

---

### 3. POST `/api/connect`
Connect to a specified software service with validation.

**Request:**
```bash
curl -X POST http://localhost:3000/api/connect \
  -H "Content-Type: application/json" \
  -d '{
    "service": "MySQL",
    "config": {
      "host": "localhost",
      "port": 3306
    }
  }'
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Successfully connected to MySQL",
  "data": {
    "service": {
      "id": 1,
      "name": "MySQL",
      "category": "Database",
      "description": "Relational database integration"
    },
    "config": {
      "host": "localhost",
      "port": 3306,
      "timestamp": "2024-01-16T10:35:00.000Z"
    },
    "connectionTime": "2024-01-16T10:35:00.000Z",
    "status": "connected"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Invalid service name or exceeds maximum length"
}
```

**Validation Rules:**
- Service name must be a string
- Maximum length: 100 characters
- Service must exist in the integration list

---

## ⚙️ Configuration

### Server Configuration
Edit `server.js` to customize:

```javascript
const PORT = process.env.PORT || 3000;  // Server port
```

### Input Validation
Maximum request body sizes:
- JSON: 10KB
- URL-encoded: 10KB

Modify in `server.js`:
```javascript
app.use(bodyParser.json({ limit: '10kb' }));
app.use(bodyParser.urlencoded({ limit: '10kb', extended: false }));
```

### CORS Configuration
Currently allows all origins. To restrict in `server.js`:
```javascript
const corsOptions = {
  origin: 'https://yourdomain.com',
  credentials: true
};
app.use(cors(corsOptions));
```

---

## 🔒 Security Features

### 1. Input Validation
- String length limits (100-1000 characters)
- Type checking for incoming data
- Server-side validation on all endpoints

### 2. Input Sanitization
- Removes HTML tags (`<>` characters)
- Prevents XSS attacks
- String trimming and normalization

### 3. Error Handling
- Safe error messages without exposing system details
- Proper HTTP status codes:
  - `200` - Success
  - `400` - Bad Request (validation error)
  - `404` - Not Found
  - `500` - Server Error

### 4. CORS Support
- Allows cross-origin requests
- Configurable for production use
- Prevents CSRF attacks

### 5. Best Practices
- No sensitive data in error messages
- No console logging in production
- Proper request size limits
- Safe JSON parsing

---

## 📱 Responsive Design

The website is fully responsive and optimized for:

- **Desktop** (1200px+)
  - Multi-column layouts
  - Full navigation menu
  - Optimized feature display

- **Tablet** (768px - 1199px)
  - Adjusted spacing and sizing
  - Flexible grid layouts

- **Mobile** (< 768px)
  - Single column layout
  - Stacked navigation
  - Touch-friendly buttons
  - Optimized form inputs

---

## 🌍 Internationalization (i18n)

The website supports two languages with automatic switching:

### Language Support
- **English (EN)** - Default language
- **Traditional Chinese (中文)** - 繁體中文

### Implementation
- Language preference stored in browser LocalStorage
- Instant translation on button click
- All UI elements support both languages
- Data attributes for dynamic translation

### How to Add More Languages
In `public/js/app.js`, expand the `I18N` object:
```javascript
const I18N = {
  en: { /* English strings */ },
  zh: { /* Chinese strings */ },
  ja: { /* Add Japanese strings here */ }
};
```

---

## 🐛 Troubleshooting

### Server won't start
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Use a different port
set PORT=3001
npm start
```

### "Cannot find module" error
```bash
# Reinstall dependencies
rm -r node_modules package-lock.json
npm install
```

### CSS/JS not loading
- Clear browser cache (Ctrl+F5)
- Check browser console for errors (F12)
- Verify file paths in `index.html`

### API endpoints return 404
- Check server is running
- Verify endpoint URLs are correct
- Check request method (GET/POST)

### Language switching not working
- Enable JavaScript in browser
- Check browser LocalStorage is enabled
- Clear browser cache and reload

### CORS errors
Ensure the frontend URL matches the CORS configuration in `server.js`

---

## 📊 Service Integration Examples

### Database Connection (MySQL)
```javascript
{
  "id": 1,
  "name": "MySQL",
  "category": "Database",
  "description": "Relational database integration"
}
```

### Cloud Storage (AWS)
```javascript
{
  "id": 5,
  "name": "AWS",
  "category": "Cloud Storage",
  "description": "Amazon Web Services integration"
}
```

### Message Queue (Kafka)
```javascript
{
  "id": 9,
  "name": "Kafka",
  "category": "Message Queue",
  "description": "Distributed streaming platform"
}
```

---

## 📄 License

MIT License - Feel free to use, modify, and distribute this project.

---

## 👨‍💻 Development

### Running in Development Mode
```bash
npm run dev
```

### Building for Production
```bash
# Ensure security settings are updated
# Update CORS configuration
# Set NODE_ENV=production
NODE_ENV=production npm start
```

### Code Structure

**Frontend (public/)**
- `index.html` - HTML structure with bilingual data attributes
- `css/style.css` - All styling and animations
- `js/app.js` - DOM manipulation, API calls, language management

**Backend (server.js)**
- Middleware setup (CORS, body-parser)
- Input validation functions
- API route handlers
- Error handling middleware

---

## 🤝 Contributing

To contribute to this project:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📞 Support

For issues or questions:
- Check the Troubleshooting section
- Review API documentation
- Examine browser console for errors
- Check server logs in terminal

---

## 🎯 Roadmap

Future enhancements planned:
- [ ] Database integration
- [ ] User authentication
- [ ] Real-time notifications
- [ ] Admin dashboard
- [ ] More language support
- [ ] Advanced analytics
- [ ] Mobile app

---

## ✅ Version History

### v1.0.0 - Initial Release
- Complete website with responsive design
- Bilingual interface (English/Chinese)
- RESTful API with 3 main endpoints
- 9 software integrations
- Full security implementation
- Comprehensive documentation

---

**Last Updated:** January 16, 2026

---

Made with ❤️ for modern web development
