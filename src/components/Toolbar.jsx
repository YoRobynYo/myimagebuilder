import React, { useState } from 'react';
import {
  MousePointer2, // Pen Tool
  Square, // Rectangular Marquee
  Lasso, // Lasso Tool
  Wand2, // Magic Wand
  Crop, // Crop Tool
  Droplet, // Eyedropper (was Eyedropper)
  Brush, // Brush Tool
  Copy, // Clone Stamp
  Eraser, // Eraser
  Palette, // Paint Bucket Tool (using Palette as alternative)
  Focus, // Blur Tool (was Blur)
  Sun, // Dodge Tool (was Dodge)
  Type, // Type Tool
  Hand, // Hand Tool
  ZoomIn, // Zoom Tool
  Scissors, // Healing Brush (closest icon)
  Move // Path Selection (closest icon)
} from 'lucide-react';
import './Toolbar.css';

const Toolbar = () => {
  const [selectedTool, setSelectedTool] = useState('move');

  const tools = [
    { id: 'move', icon: Move, name: 'Move Tool', shortcut: 'V' },
    { id: 'marquee', icon: Square, name: 'Rectangular Marquee Tool', shortcut: 'M' },
    { id: 'lasso', icon: Lasso, name: 'Lasso Tool', shortcut: 'L' },
    { id: 'wand', icon: Wand2, name: 'Magic Wand Tool', shortcut: 'W' },
    { id: 'crop', icon: Crop, name: 'Crop Tool', shortcut: 'C' },
    { id: 'eyedropper', icon: Droplet, name: 'Eyedropper Tool', shortcut: 'I' },
    { id: 'healing', icon: Scissors, name: 'Healing Brush Tool', shortcut: 'J' },
    { id: 'brush', icon: Brush, name: 'Brush Tool', shortcut: 'B' },
    { id: 'clone', icon: Copy, name: 'Clone Stamp Tool', shortcut: 'S' },
    { id: 'eraser', icon: Eraser, name: 'Eraser Tool', shortcut: 'E' },
    { id: 'gradient', icon: Palette, name: 'Gradient Tool', shortcut: 'G' }, // Using Palette instead of Bucket
    { id: 'blur', icon: Focus, name: 'Blur Tool', shortcut: 'R' }, // Using Focus instead of Blur
    { id: 'dodge', icon: Sun, name: 'Dodge Tool', shortcut: 'O' }, // Using Sun instead of Dodge
    { id: 'pen', icon: MousePointer2, name: 'Pen Tool', shortcut: 'P' },
    { id: 'type', icon: Type, name: 'Type Tool', shortcut: 'T' },
    { id: 'path', icon: Move, name: 'Path Selection Tool', shortcut: 'A' }, // Using Move for now
    { id: 'shape', icon: Square, name: 'Shape Tool', shortcut: 'U' }, // Using Square for now
    { id: 'hand', icon: Hand, name: 'Hand Tool', shortcut: 'H' },
    { id: 'zoom', icon: ZoomIn, name: 'Zoom Tool', shortcut: 'Z' }
  ];

  return (
    <div className="toolbar">
      <div className="toolbar-tools">
        {tools.map((tool) => {
          const IconComponent = tool.icon;
          return (
            <div
              key={tool.id}
              className={`tool-item ${selectedTool === tool.id ? 'active' : ''}`}
              onClick={() => setSelectedTool(tool.id)}
              title={`${tool.name} (${tool.shortcut})`}
            >
              <IconComponent size={20} />
            </div>
          );
        })}
      </div>
      <div className="color-swatches">
        <div className="foreground-color" style={{ backgroundColor: '#000000' }}></div>
        <div className="background-color" style={{ backgroundColor: '#ffffff' }}></div>
      </div>
    </div>
  );
};

export default Toolbar;