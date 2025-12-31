import React, { useCallback } from 'react';
import { DesignState } from '../types';

export const useDownloadDesign = (design: DesignState, svgRef: React.RefObject<SVGSVGElement | null>) => {
  const handleDownload = useCallback(() => {
    const svgElement = svgRef.current;
    if (!svgElement) return;

    // 1. Clone the node so we can modify it for export without affecting the UI
    const clone = svgElement.cloneNode(true) as SVGSVGElement;

    // 2. Remove shadow classes/filters from clone to prevent bounding box clipping in canvas
    clone.classList.remove('drop-shadow-2xl');
    clone.style.filter = 'none';

    // 3. Explicitly set width/height attributes on the clone to match viewBox
    // This prevents the browser from defaulting to 300x150 or cropping content
    const viewBox = svgElement.viewBox.baseVal;
    clone.setAttribute('width', viewBox.width.toString());
    clone.setAttribute('height', viewBox.height.toString());

    // 4. Serialize
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(clone);

    // 5. Add namespace and headers
    const svgString = `<?xml version="1.0" standalone="no"?>\r\n${source}`;
    
    // 6. Draw to Canvas
    const image = new Image();
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    image.onload = () => {
      const canvas = document.createElement("canvas");
      // High resolution scale
      const scaleFactor = 4; 
      canvas.width = viewBox.width * scaleFactor;
      canvas.height = viewBox.height * scaleFactor;
      
      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Clear transparency
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.scale(scaleFactor, scaleFactor);
        ctx.drawImage(image, 0, 0);
        
        const pngUrl = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.href = pngUrl;
        downloadLink.download = `${design.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_${design.type.toLowerCase()}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      }
      URL.revokeObjectURL(url);
    };

    image.src = url;
  }, [design, svgRef]);

  return handleDownload;
};
