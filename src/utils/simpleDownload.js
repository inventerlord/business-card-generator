export const simpleDownload = async (element, filename) => {
    return new Promise(async (resolve, reject) => {
        try {
            const html2canvas = (await import('html2canvas')).default;

            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                allowTaint: false,
                backgroundColor: '#ffffff',
                removeContainer: true
            });

            canvas.toBlob((blob) => {
                if (blob) {
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${filename}.png`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                    resolve();
                } else {
                    reject(new Error('Could not create blob'));
                }
            });
        } catch (error) {
            console.log("error cavas", error);

            reject(error);
        }
    });
};