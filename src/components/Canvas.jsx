import React, { useState, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCw, Maximize2 } from 'lucide-react';
import './Canvas.css';

const Canvas = () => {
  const [zoom, setZoom] = useState(100);
  const [canvasSize, setCanvasSize] = useState({ width: 1920, height: 1080 });
  const canvasRef = useRef(null);

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 25, 500));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 25, 25));
  };

  const handleFitToScreen = () => {
    setZoom(100);
  };

  return (
    <div className="canvas-container">
      <div className="canvas-header">
        <div className="document-info">
          <span className="document-name">lightbulb_q7zax44865_1920.png @ {zoom}% (Layer 1, RGB/8*)</span>
        </div>
        <div className="canvas-controls">
          <button onClick={handleZoomOut} title="Zoom Out">
            <ZoomOut size={16} />
          </button>
          <span className="zoom-level">{zoom}%</span>
          <button onClick={handleZoomIn} title="Zoom In">
            <ZoomIn size={16} />
          </button>
          <button onClick={handleFitToScreen} title="Fit to Screen">
            <Maximize2 size={16} />
          </button>
        </div>
      </div>

      <div className="canvas-workspace">
        <div className="canvas-background">
          <div 
            className="canvas-area"
            ref={canvasRef}
            style={{
              width: `${(canvasSize.width * zoom) / 100}px`,
              height: `${(canvasSize.height * zoom) / 100}px`,
            }}
          >
            <div className="canvas-content">
              {/* This would be where the actual image/canvas content goes */}
              <div className="placeholder-content">
                <div className="lightbulb-placeholder">
                  <div className="bulb-shape"></div>
                  <div className="bulb-base"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="canvas-rulers">
          <div className="ruler ruler-horizontal"></div>
          <div className="ruler ruler-vertical"></div>
        </div>
      </div>

      <div className="canvas-status">
        <div className="status-left">
          <span>Doc: {canvasSize.width} x {canvasSize.height} px (72 ppi)</span>
        </div>
        <div className="status-right">
          <span>ImageBuilder 2025</span>
        </div>
      </div>
    </div>
  );
};

export default Canvas;

