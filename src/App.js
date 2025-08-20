import React, { useEffect } from 'react';
import './css/style.css'; 

function App() {
  useEffect(() => {
    // Canvas setup
    const canvas = document.getElementById('main-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let currentTool = 'move';
    let isDrawing = false;

    // Set canvas size
    function resizeCanvas() {
      const container = document.querySelector('.canvas-area');
      if (!container) return;
      
      canvas.width = container.clientWidth - 20;
      canvas.height = container.clientHeight - 20;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Tool selection
    document.querySelectorAll('.tool-btn').forEach(tool => {
      tool.addEventListener('click', function() {
        document.querySelectorAll('.tool-btn').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        currentTool = this.dataset.tool;

        // Update cursor
        const cursors = {
          'move': 'move',
          'marquee': 'crosshair',
          'lasso': 'crosshair',
          'wand': 'crosshair',
          'crop': 'crosshair',
          'eyedropper': 'crosshair',
          'healing': 'crosshair',
          'brush': 'crosshair',
          'clone': 'crosshair',
          'eraser': 'cell',
          'gradient': 'crosshair',
          'blur': 'crosshair',
          'dodge': 'crosshair',
          'pen': 'crosshair',
          'type': 'text',
          'path': 'crosshair',
          'shape': 'crosshair',
          'hand': 'grab',
          'zoom': 'zoom-in'
        };
        canvas.style.cursor = cursors[currentTool] || 'default';
      });
    });

    // Drawing logic
    function startDrawing(e) {
      isDrawing = true;
      ctx.beginPath();
      draw(e);
    }

    function draw(e) {
      if (!isDrawing) return;

      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      switch (currentTool) {
        case 'brush':
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.strokeStyle = '#000000';
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x, y);
          break;

        case 'eraser':
          ctx.lineWidth = 20;
          ctx.globalCompositeOperation = 'destination-out';
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x, y);
          break;

        default:
          break;
      }
    }

    function stopDrawing() {
      isDrawing = false;
      ctx.beginPath();
      ctx.globalCompositeOperation = 'source-over';
    }

    // Add event listeners
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    // Initialize
    setTimeout(resizeCanvas, 100); // Delay to ensure DOM is ready
    window.addEventListener('resize', resizeCanvas);

    // Cleanup
    return () => {
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('mouseout', stopDrawing);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="photoshop-layout">
      {/* Left Toolbar */}
      <div className="toolbar-left">
        <div className="tool-group">
          <button className="tool-btn active" data-tool="move" title="Move Tool (V)">
            <span className="tool-icon">↖</span>
          </button>
          <button className="tool-btn" data-tool="marquee" title="Rectangular Marquee Tool (M)">
            <span className="tool-icon">⬛</span>
          </button>
        </div>

        <div className="tool-group">
          <button className="tool-btn" data-tool="lasso" title="Lasso Tool (L)">
            <span className="tool-icon">○</span>
          </button>
          <button className="tool-btn" data-tool="wand" title="Magic Wand Tool (W)">
            <span className="tool-icon">✦</span>
          </button>
        </div>

        <div className="tool-group">
          <button className="tool-btn" data-tool="crop" title="Crop Tool (C)">
            <span className="tool-icon">⧉</span>
          </button>
          <button className="tool-btn" data-tool="eyedropper" title="Eyedropper Tool (I)">
            <span className="tool-icon">💧</span>
          </button>
        </div>

        <div className="tool-group">
          <button className="tool-btn" data-tool="healing" title="Spot Healing Brush Tool (J)">
            <span className="tool-icon">✚</span>
          </button>
          <button className="tool-btn" data-tool="brush" title="Brush Tool (B)">
            <span className="tool-icon">🖌</span>
          </button>
        </div>

        <div className="tool-group">
          <button className="tool-btn" data-tool="clone" title="Clone Stamp Tool (S)">
            <span className="tool-icon">⊕</span>
          </button>
          <button className="tool-btn" data-tool="eraser" title="Eraser Tool (E)">
            <span className="tool-icon">▣</span>
          </button>
        </div>

        <div className="tool-group">
          <button className="tool-btn" data-tool="gradient" title="Gradient Tool (G)">
            <span className="tool-icon">▤</span>
          </button>
          <button className="tool-btn" data-tool="blur" title="Blur Tool">
            <span className="tool-icon">●</span>
          </button>
        </div>

        <div className="tool-group">
          <button className="tool-btn" data-tool="dodge" title="Dodge Tool (O)">
            <span className="tool-icon">◐</span>
          </button>
          <button className="tool-btn" data-tool="pen" title="Pen Tool (P)">
            <span className="tool-icon">✒</span>
          </button>
        </div>

        <div className="tool-group">
          <button className="tool-btn" data-tool="type" title="Type Tool (T)">
            <span className="tool-icon">T</span>
          </button>
          <button className="tool-btn" data-tool="path" title="Path Selection Tool (A)">
            <span className="tool-icon">↗</span>
          </button>
        </div>

        <div className="tool-group">
          <button className="tool-btn" data-tool="shape" title="Rectangle Tool (U)">
            <span className="tool-icon">▭</span>
          </button>
          <button className="tool-btn" data-tool="hand" title="Hand Tool (H)">
            <span className="tool-icon">✋</span>
          </button>
        </div>

        <div className="tool-group">
          <button className="tool-btn" data-tool="zoom" title="Zoom Tool (Z)">
            <span className="tool-icon">🔍</span>
          </button>
        </div>

        {/* Color Swatches */}
        <div className="color-section">
          <div className="color-swatches">
            <div className="color-fg" style={{backgroundColor: '#000000'}} title="Foreground Color"></div>
            <div className="color-bg" style={{backgroundColor: '#ffffff'}} title="Background Color"></div>
          </div>
          <div className="color-reset" title="Reset Colors">↻</div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Top Menu Bar */}
        <div className="menu-bar">
          <span className="menu-item">File</span>
          <span className="menu-item">Edit</span>
          <span className="menu-item">Image</span>
          <span className="menu-item">Layer</span>
          <span className="menu-item">Type</span>
          <span className="menu-item">Select</span>
          <span className="menu-item">Filter</span>
          <span className="menu-item">3D</span>
          <span className="menu-item">View</span>
          <span className="menu-item">Window</span>
          <span className="menu-item">Help</span>
        </div>

        {/* Tool Options Bar */}
        <div className="tool-options-bar">
          <div className="tool-options">
            Tool options will appear here based on selected tool
          </div>
        </div>

        {/* Canvas Area */}
        <div className="canvas-container">
          <div className="canvas-area">
            <canvas id="main-canvas"></canvas>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;





// import React, { useEffect } from 'react';
// import './css/style.css'; 

// function App() {
//   useEffect(() => {
//     // Canvas setup
//     const canvas = document.getElementById('main-canvas');
//     if (!canvas) return;
    
//     const ctx = canvas.getContext('2d');
//     let currentTool = 'move';
//     let isDrawing = false;

//     // Set canvas size
//     function resizeCanvas() {
//       const container = document.querySelector('.canvas-area');
//       if (!container) return;
      
//       canvas.width = container.clientWidth * 0.9;
//       canvas.height = container.clientHeight * 0.9;
//       ctx.fillStyle = '#ffffff';
//       ctx.fillRect(0, 0, canvas.width, canvas.height);
//     }

//     // Tool selection
//     document.querySelectorAll('.tool-icon').forEach(tool => {
//       tool.addEventListener('click', function() {
//         document.querySelectorAll('.tool-icon').forEach(t => t.classList.remove('active'));
//         this.classList.add('active');
//         currentTool = this.dataset.tool;

//         // Update cursor
//         const cursors = {
//           'move': 'move',
//           'brush': 'crosshair',
//           'eraser': 'cell',
//           'text': 'text'
//         };
//         canvas.style.cursor = cursors[currentTool] || 'default';
//       });
//     });

//     // Drawing logic
//     function startDrawing(e) {
//       isDrawing = true;
//       draw(e);
//     }

//     function draw(e) {
//       if (!isDrawing) return;

//       const rect = canvas.getBoundingClientRect();
//       const x = e.clientX - rect.left;
//       const y = e.clientY - rect.top;

//       switch (currentTool) {
//         case 'brush':
//           ctx.lineWidth = 5;
//           ctx.lineCap = 'round';
//           const colorElement = document.querySelector('.foreground-color');
//           ctx.strokeStyle = colorElement ? colorElement.style.backgroundColor : '#000000';
//           ctx.lineTo(x, y);
//           ctx.stroke();
//           ctx.beginPath();
//           ctx.moveTo(x, y);
//           break;

//         case 'eraser':
//           ctx.lineWidth = 20;
//           ctx.globalCompositeOperation = 'destination-out';
//           ctx.lineTo(x, y);
//           ctx.stroke();
//           ctx.beginPath();
//           ctx.moveTo(x, y);
//           break;

//         default:
//           // Handle other tools or do nothing
//           break;
//       }
//     }

//     function stopDrawing() {
//       isDrawing = false;
//       ctx.beginPath();
//       ctx.globalCompositeOperation = 'source-over'; // Reset composite operation
//     }

//     // Add event listeners
//     canvas.addEventListener('mousedown', startDrawing);
//     canvas.addEventListener('mousemove', draw);
//     canvas.addEventListener('mouseup', stopDrawing);
//     canvas.addEventListener('mouseout', stopDrawing);

//     // Initialize
//     resizeCanvas();
//     window.addEventListener('resize', resizeCanvas);

//     // Cleanup function
//     return () => {
//       canvas.removeEventListener('mousedown', startDrawing);
//       canvas.removeEventListener('mousemove', draw);
//       canvas.removeEventListener('mouseup', stopDrawing);
//       canvas.removeEventListener('mouseout', stopDrawing);
//       window.removeEventListener('resize', resizeCanvas);
//     };
//   }, []);

//   return (
//     <div className="imagebuilder-app">
//       <h1>ImageBuilder</h1>
      
//       {/* Toolbar */}
//       <div className="toolbar">
//         <div className="tool-icon active" data-tool="move" title="Move">🔄</div>
//         <div className="tool-icon" data-tool="brush" title="Brush">🖌️</div>
//         <div className="tool-icon" data-tool="eraser" title="Eraser">🧽</div>
//         <div className="tool-icon" data-tool="text" title="Text">📝</div>
//         <div className="foreground-color" style={{backgroundColor: '#000000', width: '30px', height: '30px', border: '1px solid #ccc'}}></div>
//       </div>

//       {/* Canvas Area */}
//       <div className="canvas-area" style={{width: '100%', height: '500px', border: '1px solid #ccc'}}>
//         <canvas id="main-canvas" style={{border: '1px solid #000'}}></canvas>
//       </div>
//     </div>
//   );
// }

// export default App;