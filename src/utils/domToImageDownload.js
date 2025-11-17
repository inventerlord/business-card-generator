import domtoimage from 'dom-to-image';

export const domToImageDownload = async (element, filename) => {
  return new Promise(async (resolve, reject) => {
    try {
      console.log('Starting dom-to-image download...');
      
      // Get the element dimensions
      const width = element.offsetWidth;
      const height = element.offsetHeight;
      const scale = 3; // High resolution

      const dataUrl = await domtoimage.toPng(element, {
        width: width * scale,
        height: height * scale,
        style: {
          transform: `scale(${scale})`,
          transformOrigin: 'top left'
        },
        quality: 1.0,
        cacheBust: true
      });

      // Create download link
      const link = document.createElement('a');
      link.download = `${filename || 'business-card'}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      resolve();
    } catch (error) {
      console.error('dom-to-image error:', error);
      reject(new Error(`Download failed: ${error.message}`));
    }
  });
};