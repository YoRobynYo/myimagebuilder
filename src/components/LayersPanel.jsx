import React, { useState } from 'react';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  // Unlock, 
  Link, 
  Trash2, 
  Plus,
  MoreHorizontal,
  Search
} from 'lucide-react';
import './LayersPanel.css';

const LayersPanel = () => {
  const [layers, setLayers] = useState([
    { id: 1, name: 'Layer 1', visible: true, locked: false, opacity: 100 },
    { id: 2, name: 'Layer 2', visible: true, locked: false, opacity: 100 },
    { id: 3, name: 'Background', visible: true, locked: true, opacity: 100 }
  ]);
  
  const [selectedLayer, setSelectedLayer] = useState(1);
  const [blendMode, setBlendMode] = useState('Normal');
  const [opacity, setOpacity] = useState(100);

  const toggleLayerVisibility = (layerId) => {
    setLayers(layers.map(layer => 
      layer.id === layerId ? { ...layer, visible: !layer.visible } : layer
    ));
  };

  const toggleLayerLock = (layerId) => {
    setLayers(layers.map(layer => 
      layer.id === layerId ? { ...layer, locked: !layer.locked } : layer
    ));
  };

  return (
    <div className="layers-panel">
      <div className="panel-header">
        <div className="panel-tabs">
          <div className="tab active">Layers</div>
          <div className="tab">Channels</div>
          <div className="tab">Paths</div>
        </div>
      </div>

      <div className="blend-controls">
        <select 
          value={blendMode} 
          onChange={(e) => setBlendMode(e.target.value)}
          className="blend-mode-select"
        >
          <option>Normal</option>
          <option>Multiply</option>
          <option>Screen</option>
          <option>Overlay</option>
          <option>Soft Light</option>
          <option>Hard Light</option>
          <option>Color Dodge</option>
          <option>Color Burn</option>
          <option>Darken</option>
          <option>Lighten</option>
        </select>

        <div className="opacity-control">
          <label>Opacity:</label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={opacity}
            onChange={(e) => setOpacity(e.target.value)}
          />
          <span>{opacity}%</span>
        </div>

        <div className="lock-controls">
          <Lock size={16} />
          <div className="lock-icons">
            <div className="lock-icon"></div>
            <div className="lock-icon"></div>
            <div className="lock-icon"></div>
            <div className="lock-icon"></div>
          </div>
        </div>

        <div className="fill-control">
          <label>Fill:</label>
          <input type="range" min="0" max="100" value="100" />
          <span>100%</span>
        </div>
      </div>

      <div className="layer-search">
        <Search size={14} />
        <input type="text" placeholder="Filter layers" />
      </div>

      <div className="layer-list">
        {layers.map((layer) => (
          <div 
            key={layer.id}
            className={`layer-item ${selectedLayer === layer.id ? 'selected' : ''}`}
            onClick={() => setSelectedLayer(layer.id)}
          >
            <div className="layer-visibility" onClick={(e) => {
              e.stopPropagation();
              toggleLayerVisibility(layer.id);
            }}>
              {layer.visible ? <Eye size={16} /> : <EyeOff size={16} />}
            </div>
            
            <div className="layer-thumbnail">
              <div className="thumbnail-placeholder"></div>
            </div>
            
            <div className="layer-info">
              <span className="layer-name">{layer.name}</span>
            </div>
            
            <div className="layer-lock" onClick={(e) => {
              e.stopPropagation();
              toggleLayerLock(layer.id);
            }}>
              {layer.locked && <Lock size={14} />}
            </div>
          </div>
        ))}
      </div>

      <div className="layer-controls">
        <div className="control-button">
          <Link size={16} />
        </div>
        <div className="control-button">
          <MoreHorizontal size={16} />
        </div>
        <div className="control-button">
          <Plus size={16} />
        </div>
        <div className="control-button">
          <Trash2 size={16} />
        </div>
      </div>
    </div>
  );
};

export default LayersPanel;

