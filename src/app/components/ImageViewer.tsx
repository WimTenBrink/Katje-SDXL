import React, { useState, useRef, useEffect } from 'react';
import { Maximize, ZoomIn, Download, Copy, Check } from 'lucide-react';
import { cn } from './Controls';

interface ImageViewerProps {
  src: string;
  className?: string;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ src, className }) => {
  const [zoom, setZoom] = useState(1); // 1 = fit to window
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Default zoom to fit window on load
    handleFitToWindow();
  }, [src]);

  const handleCopy = async () => {
    try {
      const response = await fetch(src);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ [blob.type]: blob })
      ]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy image", err);
    }
  };

  const handleFitToWindow = () => {
    if (containerRef.current && imgRef.current) {
      const containerWidth = containerRef.current.clientWidth;
      const containerHeight = containerRef.current.clientHeight;
      const imgWidth = imgRef.current.naturalWidth || containerWidth;
      const imgHeight = imgRef.current.naturalHeight || containerHeight;

      const scale = Math.min(containerWidth / imgWidth, containerHeight / imgHeight);
      setZoom(Math.max(0.05, Math.min(10, scale)));
      setOffset({ x: 0, y: 0 });
    }
  };

  const handleZoom100 = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomStep = 0.05;
    const newZoom = e.deltaY < 0 ? zoom + zoomStep : zoom - zoomStep;
    // Round to nearest 0.05 as requested
    const roundedZoom = Math.round(newZoom * 20) / 20;
    setZoom(Math.max(0.05, Math.min(10, roundedZoom)));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setOffset(prev => ({
        x: prev.x + e.movementX,
        y: prev.y + e.movementY
      }));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const downloadImage = async () => {
    // In a real app we'd convert to PNG if needed. For now basic download.
    const link = document.createElement('a');
    link.href = src;
    link.download = 'generated-image.png';
    link.click();
  };

  return (
    <div className={cn("relative w-full h-full bg-[#0a080d] overflow-hidden rounded-lg border border-[#2d243a]", className)}>
      <div 
        ref={containerRef}
        className="w-full h-full flex items-center justify-center cursor-move"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <img 
          ref={imgRef}
          src={src} 
          alt="Preview" 
          draggable={false}
          style={{ 
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
            transition: isDragging ? 'none' : 'transform 0.1s ease-out'
          }}
          className="max-w-none shadow-2xl transition-transform"
        />
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#1a1625]/80 backdrop-blur-md px-4 py-2 rounded-full border border-[#2d243a] shadow-xl">
        <button onClick={handleFitToWindow} className="p-2 hover:text-[#a78bfa] transition-colors" title="Fit to Window">
          <Maximize className="w-5 h-5" />
        </button>
        <button onClick={handleZoom100} className="p-2 hover:text-[#a78bfa] transition-colors" title="100% Zoom">
          <ZoomIn className="w-5 h-5" />
        </button>
        <div className="w-px h-4 bg-[#2d243a] mx-1" />
        <span className="text-xs font-mono w-16 text-center">{Math.round(zoom * 100)}%</span>
        <div className="w-px h-4 bg-[#2d243a] mx-1" />
        <button onClick={downloadImage} className="p-2 hover:text-[#a78bfa] transition-colors" title="Download PNG">
          <Download className="w-5 h-5" />
        </button>
        <button onClick={handleCopy} className="p-2 hover:text-[#a78bfa] transition-colors" title="Copy to Clipboard">
          {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};
