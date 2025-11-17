import html2canvas from 'html2canvas';

export const downloadCard = async (element, filename) => {
  try {
    console.log('Starting download process...');
    console.log('Element:', element);
    console.log('Element dimensions:', element.offsetWidth, 'x', element.offsetHeight);

    // Create a simple backup element for testing
    const testElement = document.createElement('div');
    testElement.innerHTML = `
      <div style="
        width: 350px; 
        height: 200px; 
        background: linear-gradient(135deg, #2563eb, #7c3aed); 
        color: white; 
        padding: 20px; 
        border-radius: 16px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        font-family: Arial, sans-serif;
      ">
        <h2 style="margin: 0; font-size: 24px;">Test Card</h2>
        <p style="margin: 10px 0 0 0;">This is a test</p>
      </div>
    `;
    
    document.body.appendChild(testElement);

    const canvas = await html2canvas(testElement.firstChild, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: null,
      logging: true,
      width: 350,
      height: 200
    });

    document.body.removeChild(testElement);

    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Canvas is empty - no blob created'));
          return;
        }
        
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        
        link.href = url;
        link.download = `${filename || 'business-card'}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        resolve();
      }, 'image/png', 1.0);
    });
    
  } catch (error) {
    console.error('Error in downloadCard:', error);
    throw new Error(`Download failed: ${error.message}`);
  }
};