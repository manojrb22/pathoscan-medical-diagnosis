# PathoScan - Medical Diagnosis Application

A comprehensive medical diagnosis application built with Angular frontend and Node.js backend that helps users identify potential diseases based on their symptoms.

## 🚀 Features

- **Symptom Selection**: Interactive interface to select multiple symptoms
- **Disease Diagnosis**: AI-powered analysis to suggest potential diseases
- **Results Display**: Detailed results with confidence scores
- **PDF Export**: Generate and download diagnosis reports
- **Responsive Design**: Modern UI with Tailwind CSS
- **Dark/Light Theme**: Toggle between themes for better user experience

## 🛠️ Tech Stack

### Frontend
- **Angular 20** - Modern web framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **RxJS** - Reactive programming
- **jsPDF** - PDF generation

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **JSON Database** - Symptom-disease mapping

## 📁 Project Structure

```
WEB-Angular/
├── pathoscan-app/          # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── home/
│   │   │   │   ├── select-symptoms/
│   │   │   │   ├── results/
│   │   │   │   ├── about/
│   │   │   │   └── navbar/
│   │   │   ├── app.component.*
│   │   │   ├── app.routes.ts
│   │   │   └── theme.service.ts
│   │   ├── index.html
│   │   └── main.ts
│   ├── package.json
│   └── angular.json
├── pathoscan-api/          # Node.js backend
│   ├── server.js
│   ├── symptoms-diseases.json
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/pathoscan.git
   cd pathoscan
   ```

2. **Install frontend dependencies**
   ```bash
   cd pathoscan-app
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../pathoscan-api
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd pathoscan-api
   npm start
   ```
   The API will run on `http://localhost:3000`

2. **Start the frontend application**
   ```bash
   cd pathoscan-app
   npm start
   ```
   The app will run on `http://localhost:4200`

## 📱 Usage

1. **Select Symptoms**: Choose from the available symptoms list
2. **Get Diagnosis**: Click "Get Diagnosis" to analyze your symptoms
3. **View Results**: Review the suggested diseases with confidence scores
4. **Export Report**: Download a PDF report of your diagnosis

## 🎨 Features in Detail

### Symptom Selection
- Multi-select interface for choosing symptoms
- Real-time search and filtering
- Categorized symptom groups

### Diagnosis Engine
- Advanced algorithm for disease matching
- Confidence scoring system
- Multiple disease suggestions

### Results Display
- Clean, organized results presentation
- Detailed disease information
- Confidence indicators

### PDF Export
- Professional report generation
- Includes all selected symptoms and results
- Downloadable format

## 🔧 Development

### Available Scripts

**Frontend (pathoscan-app)**
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run unit tests

**Backend (pathoscan-api)**
- `npm start` - Start the server
- `node server.js` - Alternative start command

### Building for Production

```bash
cd pathoscan-app
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Angular team for the amazing framework
- Tailwind CSS for the utility-first CSS approach
- Medical professionals who helped validate the symptom-disease mappings

## 📞 Support

If you have any questions or suggestions, please feel free to open an issue or contact me directly.

---

⭐ Star this repository if you found it helpful!
