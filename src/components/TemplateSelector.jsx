import React from 'react';

const TemplateSelector = ({ selectedTemplate, onTemplateChange }) => {
  const templates = [
    { id: 'modern', name: 'Modern', cssClass: 'bg-custom-modern' },
    { id: 'professional', name: 'Professional', cssClass: 'bg-custom-professional' },
    { id: 'creative', name: 'Creative', cssClass: 'bg-custom-creative' },
    { id: 'minimal', name: 'Minimal', cssClass: 'bg-custom-minimal' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Choose Template</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onTemplateChange(template.id)}
            className={`p-4 rounded-xl border-2 transition-all transform hover:scale-105 ${
              selectedTemplate === template.id 
                ? 'border-blue-500 ring-2 ring-blue-200' 
                : 'border-gray-200'
            }`}
          >
            <div className={`h-16 rounded-lg mb-2 ${template.cssClass}`}></div>
            <span className="text-sm font-medium text-gray-700">{template.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;