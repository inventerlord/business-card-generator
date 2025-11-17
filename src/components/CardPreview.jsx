import React, { useRef, useState } from 'react';
import { domToImageDownload } from '../utils/domToImageDownload';

const CardPreview = ({ cardData, template }) => {
    const cardRef = useRef();
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownload = async () => {
        if (!cardData.name || isDownloading) return;

        setIsDownloading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            await domToImageDownload(cardRef.current, cardData.name);
        } catch (error) {
            console.error('Download error:', error);
            alert('Error downloading card. Please try again.');
        } finally {
            setIsDownloading(false);
        }
    };

    const renderTemplate = () => {
        const templates = {
            modern: (
                <div className="bg-linear-to-br from-blue-600 to-purple-700 text-white p-6 rounded-2xl shadow-xl w-full h-full flex">
                    {/* Image Section */}
                    {cardData.image && (
                        <div className="shrink-0 mr-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/30">
                                <img 
                                    src={cardData.image} 
                                    alt="Profile" 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    )}
                    {/* Content Section */}
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold mb-2">{cardData.name || 'Your Name'}</h2>
                        <p className="text-blue-100 text-lg mb-4">{cardData.title || 'Job Title'}</p>
                        <div className="space-y-2 text-sm">
                            {cardData.company && <p>{cardData.company}</p>}
                            {cardData.email && <p>{cardData.email}</p>}
                            {cardData.phone && <p>{cardData.phone}</p>}
                            {cardData.website && <p>{cardData.website}</p>}
                            {cardData.address && <p className="text-xs">{cardData.address}</p>}
                        </div>
                    </div>
                </div>
            ),
            professional: (
                <div className="bg-linear-to-br from-gray-800 to-gray-900 text-white p-6 rounded-2xl shadow-xl w-full h-full flex">
                    {/* Image Section */}
                    {cardData.image && (
                        <div className="shrink-0 mr-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-400">
                                <img 
                                    src={cardData.image} 
                                    alt="Profile" 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    )}
                    {/* Content Section */}
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold mb-2">{cardData.name || 'Your Name'}</h2>
                        <p className="text-gray-300 text-lg mb-4 border-l-4 border-white pl-3">{cardData.title || 'Job Title'}</p>
                        <div className="space-y-2 text-sm text-gray-200">
                            {cardData.company && <p>🏢 {cardData.company}</p>}
                            {cardData.email && <p>📧 {cardData.email}</p>}
                            {cardData.phone && <p>📞 {cardData.phone}</p>}
                            {cardData.website && <p>🌐 {cardData.website}</p>}
                        </div>
                    </div>
                </div>
            ),
            creative: (
                <div className="bg-linear-to-br from-green-500 to-blue-600 text-white p-6 rounded-2xl shadow-xl w-full h-full flex flex-col">
                    {/* Header with Image */}
                    <div className="flex items-start mb-4">
                        {cardData.image && (
                            <div className="shrink-0 mr-4">
                                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/40">
                                    <img 
                                        src={cardData.image} 
                                        alt="Profile" 
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        )}
                        <div className="flex-1">
                            <h2 className="text-2xl font-bold mb-1">{cardData.name || 'Your Name'}</h2>
                            <p className="text-green-100 text-lg italic">{cardData.title || 'Job Title'}</p>
                        </div>
                    </div>
                    {/* Contact Info */}
                    <div className="space-y-2 text-sm bg-white/20 p-4 rounded-lg">
                        {cardData.company && <p>📍 {cardData.company}</p>}
                        {cardData.email && <p>✉️ {cardData.email}</p>}
                        {cardData.phone && <p>📱 {cardData.phone}</p>}
                        {cardData.website && <p>🔗 {cardData.website}</p>}
                    </div>
                </div>
            ),
            minimal: (
                <div className="bg-white border-2 border-gray-800 text-gray-800 p-6 rounded-2xl shadow-xl w-full h-full flex">
                    {/* Image Section */}
                    {cardData.image && (
                        <div className="shrink-0 mr-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-300">
                                <img 
                                    src={cardData.image} 
                                    alt="Profile" 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    )}
                    {/* Content Section */}
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold mb-2">{cardData.name || 'Your Name'}</h2>
                        <p className="text-gray-600 text-lg mb-4">{cardData.title || 'Job Title'}</p>
                        <div className="space-y-1 text-sm border-t border-gray-300 pt-4">
                            {cardData.company && <p>{cardData.company}</p>}
                            {cardData.email && <p>{cardData.email}</p>}
                            {cardData.phone && <p>{cardData.phone}</p>}
                            {cardData.website && <p>{cardData.website}</p>}
                        </div>
                    </div>
                </div>
            )
        };

        return templates[template] || templates.modern;
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 lg:sticky lg:top-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Preview</h2>

            <div className="flex flex-col items-center space-y-8">
                {/* Card Preview Container */}
                <div className="w-full max-w-sm">
                    <div
                        ref={cardRef}
                        className=" w-full bg-white rounded-2xl overflow-hidden"
                    >
                        {renderTemplate()}
                    </div>
                </div>

                {/* Download Button Container */}
                <div className="w-full max-w-sm">
                    <button
                        onClick={handleDownload}
                        disabled={!cardData.name || isDownloading}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                        {isDownloading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span>Downloading...</span>
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <span>Download Card</span>
                            </>
                        )}
                    </button>

                    {!cardData.name && (
                        <p className="text-sm text-gray-500 text-center mt-3">
                            Add your name to enable download
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CardPreview;