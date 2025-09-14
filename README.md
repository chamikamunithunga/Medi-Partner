# Medi Partner

A modern React + Vite frontend application for AI-powered medical prescription analysis. This system automatically reads handwritten medical prescriptions and identifies medicines using advanced OCR and NLP technologies.

## Features

- **Modern UI/UX**: Clean, responsive design built with React and CSS
- **Dual Upload Interface**: Separate upload sections for PDF and handwritten prescriptions
- **Drag & Drop Upload**: Easy image upload with drag-and-drop functionality
- **AI Processing Simulation**: Simulates TrOCR handwriting recognition workflow
- **Medicine Extraction**: Displays extracted medicines with confidence scores
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Accessibility**: Built with accessibility best practices

## Technology Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **CSS3** - Modern CSS with flexbox and grid layouts
- **SVG Icons** - Scalable vector graphics for crisp icons

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd navi
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be available in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # App header with Medi Partner branding
│   ├── Header.css
│   ├── ImageUpload.jsx     # Dual upload component (PDF & images)
│   ├── ImageUpload.css
│   ├── MedicineResults.jsx # Medicine extraction results display
│   └── MedicineResults.css
├── App.jsx                 # Main application component
├── App.css                 # Global app styles
├── index.css              # Global CSS reset and base styles
└── main.jsx               # Application entry point
```

## Features Overview

### Dual Upload Interface
- **PDF Upload**: Dedicated section for digital prescription files
- **Image Upload**: Separate section for handwritten prescription photos
- Visual distinction with color-coded themes (Red for PDF, Green for Images)
- Format-specific file validation and error handling

### File Upload
- Drag and drop functionality for both upload types
- File format validation (PDF for digital, JPG/PNG for images)
- File size validation (max 10MB)
- Visual feedback for drag states
- Type-specific error messages

### AI Processing Simulation
- Loading states with progress indicators
- Simulated processing steps
- Different processing times based on file type
- Realistic processing time simulation

### Medicine Display
- Clean card-based layout for each medicine
- Confidence score indicators with color coding
- Original text vs normalized name comparison
- Dosage and frequency information
- Download and share functionality placeholders

### Responsive Design
- Mobile-first approach
- Flexible grid layouts that adapt to screen size
- Side-by-side upload sections on desktop
- Stacked layout on mobile devices
- Touch-friendly interface elements

## Customization

The application uses CSS custom properties and modular CSS files for easy customization. Key design elements can be modified by updating the CSS variables in the respective component stylesheets.

## Future Enhancements

- Backend API integration for real OCR processing
- User authentication and session management
- Medicine database integration (RxNorm, WHO ATC)
- Export functionality (PDF, CSV)
- Multi-language support
- Advanced image preprocessing options
- Real-time prescription validation
- Integration with pharmacy systems

## About Medi Partner

Medi Partner is designed to bridge the gap between handwritten medical prescriptions and digital healthcare systems. By leveraging cutting-edge AI technology, it helps healthcare professionals and patients digitize and understand prescription information more effectively.

## License

This project is licensed under the MIT License.
