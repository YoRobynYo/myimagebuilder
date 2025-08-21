import React, { useState } from 'react';
import { ChevronDown, Settings, Info } from 'lucide-react';
import './PropertiesPanel.css';

const PropertiesPanel = () => {
  const [activeTab, setActiveTab] = useState('properties');

  return (
    <div className="properties-panel">
      <div className="panel-header">
        <div className="panel-tabs">
          <div 
            className={`tab ${activeTab === 'properties' ? 'active' : ''}`}
            onClick={() => setActiveTab('properties')}
          >
            Properties
          </div>
          <div 
            className={`tab ${activeTab === 'adjustments' ? 'active' : ''}`}
            onClick={() => setActiveTab('adjustments')}
          >
            Adjustments
          </div>
          <div 
            className={`tab ${activeTab === 'libraries' ? 'active' : ''}`}
            onClick={() => setActiveTab('libraries')}
          >
            Libraries
          </div>
        </div>
      </div>

      <div className="panel-content">
        {activeTab === 'properties' && (
          <div className="properties-content">
            <div className="property-section">
              <div className="section-header">
                <ChevronDown size={14} />
                <span>Transform</span>
              </div>
              <div className="transform-controls">
                <div className="control-row">
                  <label>X:</label>
                  <input type="number" value="0" />
                  <label>Y:</label>
                  <input type="number" value="0" />
                </div>
                <div className="control-row">
                  <label>W:</label>
                  <input type="number" value="1920" />
                  <label>H:</label>
                  <input type="number" value="1080" />
                </div>
              </div>
            </div>

            <div className="property-section">
              <div className="section-header">
                <ChevronDown size={14} />
                <span>Align and Distribute</span>
              </div>
              <div className="align-controls">
                <div className="align-buttons">
                  <button className="align-btn">⬅</button>
                  <button className="align-btn">↔</button>
                  <button className="align-btn">➡</button>
                </div>
                <div className="align-buttons">
                  <button className="align-btn">⬆</button>
                  <button className="align-btn">↕</button>
                  <button className="align-btn">⬇</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'adjustments' && (
          <div className="adjustments-content">
            <div className="adjustment-list">
              <div className="adjustment-item">Brightness/Contrast</div>
              <div className="adjustment-item">Levels</div>
              <div className="adjustment-item">Curves</div>
              <div className="adjustment-item">Hue/Saturation</div>
              <div className="adjustment-item">Color Balance</div>
              <div className="adjustment-item">Vibrance</div>
            </div>
          </div>
        )}

        {activeTab === 'libraries' && (
          <div className="libraries-content">
            <div className="search-bar">
              <input type="text" placeholder="Search Current Library" />
            </div>
            <div className="library-sections">
              <div className="library-section">
                <h4>Color</h4>
                <div className="color-swatches">
                  <div className="swatch" style={{ backgroundColor: '#ff0000' }}></div>
                  <div className="swatch" style={{ backgroundColor: '#00ff00' }}></div>
                  <div className="swatch" style={{ backgroundColor: '#0000ff' }}></div>
                  <div className="swatch" style={{ backgroundColor: '#ffff00' }}></div>
                </div>
              </div>
              <div className="library-section">
                <h4>Gradients</h4>
                <div className="gradient-list">
                  <div className="gradient-item"></div>
                  <div className="gradient-item"></div>
                  <div className="gradient-item"></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertiesPanel;

