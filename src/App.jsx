import React from 'react';
import MenuBar from './components/MenuBar';
import Toolbar from './components/Toolbar';
import Canvas from './components/Canvas';
import LayersPanel from './components/LayersPanel';
import PropertiesPanel from './components/PropertiesPanel';
import './App.css';

function App() {
  return (
    <div className="imagebuilder-app">
      <MenuBar />
      
      <div className="main-workspace">
        <Toolbar />
        
        <div className="center-area">
          <div className="tool-options">
            <span>Tool options will appear here based on selected tool</span>
          </div>
          <Canvas />
        </div>
        
        <div className="right-panels">
          <PropertiesPanel />
          <LayersPanel />
        </div>
      </div>
    </div>
  );
}

export default App
