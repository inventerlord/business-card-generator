import React, { useState } from 'react';
import BusinessCardForm from './components/BusinessCardForm';
import CardPreview from './components/CardPreview';
import TemplateSelector from './components/TemplateSelector';

function App() {
  const [cardData, setCardData] = useState({
    name: '',
    title: '',
    email: '',
    phone: '',
    website: '',
    company: '',
    address: '',
    image: ''
  });

  const [selectedTemplate, setSelectedTemplate] = useState('modern');

  const handleInputChange = (field, value) => {
    setCardData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Static Business Card Generator
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create beautiful, downloadable business cards for your portfolio. Fill in your details, choose a template, and download your card.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Left Side - Form and Template Selection */}
          <div className="space-y-8">
            <TemplateSelector
              selectedTemplate={selectedTemplate}
              onTemplateChange={setSelectedTemplate}
            />

            <BusinessCardForm
              cardData={cardData}
              onInputChange={handleInputChange}
            />
          </div>

          {/* Right Side - Preview */}
          <div className="flex flex-col">
            <CardPreview
              cardData={cardData}
              template={selectedTemplate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;