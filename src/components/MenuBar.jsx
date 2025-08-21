import React, { useState } from 'react';
import './MenuBar.css';

const MenuBar = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  return (
    <div className="menu-bar">
      <ul>
        {/* File Menu */}
        <li
          className={activeMenu === 'file' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('file')}
          onMouseLeave={() => toggleMenu(null)}
        >
          File
          {activeMenu === 'file' && (
            <div className="dropdown-menu">
              <div className="menu-section">
                <ul>
                  <li>New...</li>
                  <li>Open...</li>
                  <li>Browse in Explorer...</li>
                  <li>Open as Smart Object...</li>
                  <li>Open Recent</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Close All</li>
                  <li>Close Others</li>
                  <li>Close and Go to Explorer...</li>
                  <li>Save</li>
                  <li>Save As...</li>
                  <li>Revert</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Export</h4>
                <ul>
                  <li>Generate</li>
                  <li>Share...</li>
                  <li>Share on Enhance...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Search Stock Images...</li>
                  <li>Place Embedded...</li>
                  <li>Place Linked...</li>
                  <li>Package...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Automate</h4>
                <ul>
                  <li>Scripts</li>
                  <li>Import</li>
                  <li>Import from Mobile...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>File Info...</li>
                  <li>Print...</li>
                  <li>Print One Copy</li>
                </ul>
              </div>
            </div>
          )}
        </li>

        {/* Edit Menu */}
        <li
          className={activeMenu === 'edit' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('edit')}
          onMouseLeave={() => toggleMenu(null)}
        >
          Edit
          {activeMenu === 'edit' && (
            <div className="dropdown-menu">
              <div className="menu-section">
                <h4>Auto Screenshot</h4>
                <ul>
                  <li>Undo</li>
                  <li>Redo</li>
                  <li>Toggle Last State</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Fade...</h4>
                <ul>
                  <li>Cut</li>
                  <li>Copy</li>
                  <li>Copy Merged</li>
                  <li>Paste</li>
                  <li>Paste Special</li>
                  <li>Clear</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Search Check Spelling...</h4>
                <ul>
                  <li>Find and Replace Text...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Fill...</h4>
                <ul>
                  <li>Stroke...</li>
                  <li>Content-Aware Fill...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Content-Aware Scale</h4>
                <ul>
                  <li>Puppet Warp</li>
                  <li>Perspective Warp</li>
                  <li>Free Transform</li>
                  <li>Transform</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Auto-Align Layers...</li>
                  <li>Auto-Blend Layers...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Define</h4>
                <ul>
                  <li>Define Brush Presets...</li>
                  <li>Define Pattern...</li>
                  <li>Define Custom Shape...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Purge</h4>
                <ul>
                  <li>PDF Presets...</li>
                  <li>Remote Connections...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Color Settings...</h4>
                <ul>
                  <li>Assign Profile...</li>
                  <li>Convert to Profile...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Keyboard Shortcuts...</h4>
                <ul>
                  <li>Menus...</li>
                  <li>Toolbar...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>AutoFill</li>
                  <li>Start Dictation...</li>
                </ul>
              </div>
            </div>
          )}
        </li>

        {/* Image Menu */}
        <li
          className={activeMenu === 'image' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('image')}
          onMouseLeave={() => toggleMenu(null)}
        >
          Image
          {activeMenu === 'image' && (
            <div className="dropdown-menu">
              <div className="menu-section">
                <h4>Mode</h4>
                <ul>
                  <li>Adjustments</li>
                  <li>Auto Tone</li>
                  <li>Auto Contrast</li>
                  <li>Auto Color</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Image Size...</li>
                  <li>Canvas Size...</li>
                  <li>Image Rotation</li>
                  <li>Crop</li>
                  <li>Trim...</li>
                  <li>Reveal All</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Duplicate...</li>
                  <li>Apply Image...</li>
                  <li>Calculations...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Variables</li>
                  <li>Apply Data Set...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Trap...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Analysis</li>
                </ul>
              </div>
            </div>
          )}
        </li>

        {/* Layer Menu */}
        <li
          className={activeMenu === 'layer' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('layer')}
          onMouseLeave={() => toggleMenu(null)}
        >
          Layer
          {activeMenu === 'layer' && (
            <div className="dropdown-menu">
              <div className="menu-section">
                <ul>
                  <li>New Layer</li>
                  <li>Duplicate Layer...</li>
                  <li>Delete</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Quick Export as PNG</li>
                  <li>Export As...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Rename Layer...</li>
                  <li>Layer Style</li>
                  <li>Smart Filter</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>New Fill Layer</li>
                  <li>New Adjustment Layer</li>
                  <li>Layer Content Options...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Layer Mask</li>
                  <li>Vector Mask</li>
                  <li>Create Clipping Mask</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Smart Objects</li>
                  <li>Video Layers</li>
                  <li>Rasterize</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>New Layer Based Slice</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Group Layers</li>
                  <li>Ungroup Layers</li>
                  <li>Hide Layers</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Arrange</li>
                  <li>Combine Shapes</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Align</li>
                  <li>Distribute</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Lock Layers...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Link Layers</li>
                  <li>Select Linked Layers</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Merge Layers</li>
                  <li>Merge Visible</li>
                  <li>Flatten Image</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Matching</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Frame Animation</li>
                </ul>
              </div>
            </div>
          )}
        </li>

        {/* Type Menu */}
        <li
          className={activeMenu === 'type' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('type')}
          onMouseLeave={() => toggleMenu(null)}
        >
          Type
          {activeMenu === 'type' && (
            <div className="dropdown-menu">
              <div className="menu-section">
                <ul>
                  <li>More Fonts...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Panels</li>
                  <li>Anti-Alias</li>
                  <li>Orientation</li>
                  <li>OpenType</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Extrude to 3D</li>
                  <li>Create Work Path</li>
                  <li>Convert to Shape</li>
                  <li>Rasterize Type Layer</li>
                  <li>Convert Text</li>
                  <li>Shape Type</li>
                  <li>Warp Text...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Match Font...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Font Preview Size</li>
                  <li>Language Options</li>
                  <li>Update All Text Layers</li>
                  <li>Replace All Missing Fonts</li>
                  <li>Resolve Missing Fonts...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Paste Lorem Ipsum</li>
                  <li>Load Default Type Styles</li>
                  <li>Save Default Type Styles</li>
                </ul>
              </div>
            </div>
          )}
        </li>

        {/* Select Menu */}
        <li
          className={activeMenu === 'select' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('select')}
          onMouseLeave={() => toggleMenu(null)}
        >
          Select
          {activeMenu === 'select' && (
            <div className="dropdown-menu">
              <div className="menu-section">
                <ul>
                  <li>Deselect</li>
                  <li>Reselect</li>
                  <li>Inverse</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>All Layers</h4>
                <ul>
                  <li>Deselect Layers</li>
                  <li>Find Layers</li>
                  <li>Isolate Layers</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Color Range...</h4>
                <ul>
                  <li>Focus Area...</li>
                  <li>Subject</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Select and Mask...</h4>
                <ul>
                  <li>Modify</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Grow Similar</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Transform Selection</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Edit in Quick Mask Mode</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Load Selection...</h4>
                <ul>
                  <li>Save Selection...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>New 3D Extrusion</li>
                </ul>
              </div>
            </div>
          )}
        </li>

        {/* Filter Menu */}
        <li
          className={activeMenu === 'filter' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('filter')}
          onMouseLeave={() => toggleMenu(null)}
        >
          Filter
          {activeMenu === 'filter' && (
            <div className="dropdown-menu">
              <div className="menu-section">
                <ul>
                  <li>Last Filter</li>
                  <li>Convert for Smart Filters</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>Filter Gallery...</h4>
                <ul>
                  <li>Adaptive Wide Angle...</li>
                  <li>Camera Raw Filter...</li>
                  <li>Lens Correction...</li>
                  <li>Liquify...</li>
                  <li>Vanishing Point...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <h4>3D</h4>
                <h4>Blur</h4>
                <h4>Blur Gallery</h4>
                <h4>Distort</h4>
                <h4>Noise</h4>
                <h4>Pixelate</h4>
                <h4>Render</h4>
                <h4>Sharpen</h4>
                <h4>Stylize</h4>
                <h4>Video</h4>
                <h4>Other</h4>
              </div>
            </div>
          )}
        </li>

        {/* 3D Menu */}
        <li
          className={activeMenu === '3d' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('3d')}
          onMouseLeave={() => toggleMenu(null)}
        >
          3D
          {activeMenu === '3d' && (
            <div className="dropdown-menu">
              <div className="menu-section">
                <ul>
                  <li>New 3D Layer from File...</li>
                  <li>Merge 3D Layers</li>
                  <li>Export 3D Layer...</li>
                  <li>Spherical Panorama</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Get More Content...</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>New 3D Extrusion from Selected Layer</li>
                  <li>New 3D Extrusion from Selected Path</li>
                  <li>New 3D Extrusion from Current Selection</li>
                  <li>New Mesh from Layer</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Group Objects</li>
                  <li>Group All Objects in Scene</li>
                  <li>Move Object to Ground Plane</li>
                  <li>Pack Objects on Ground Plane</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>New Tiled Painting from Layer</li>
                  <li>Generate UVs...</li>
                  <li>Paint Falloff...</li>
                  <li>Paint System</li>
                  <li>Paint on Target Texture</li>
                  <li>Select Printable Areas</li>
                  <li>Create Painting Overlay</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Split Extrusion</li>
                  <li>Apply Cross Section to Scene</li>
                  <li>Unify Scene for 3D Printing</li>
                  <li>Simplify Mesh(es)...</li>
                  <li>Make Work Path from 3D Layer</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Render 3D Layer</li>
                  <li>Render Document To File...</li>
                  <li>Sketch With Current Brush</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>3D Print Settings...</li>
                  <li>3D Print...</li>
                </ul>
              </div>
            </div>
          )}
        </li>

        {/* View Menu */}
        <li
          className={activeMenu === 'view' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('view')}
          onMouseLeave={() => toggleMenu(null)}
        >
          View
          {activeMenu === 'view' && (
            <div className="dropdown-menu">
              {/* View menu content would go here */}
              <div className="menu-section">
                <ul>
                  <li>Proof Setup</li>
                  <li>Proof Colors</li>
                  <li>Gamut Warning</li>
                </ul>
              </div>

              <div className="menu-divider"></div>

              <div className="menu-section">
                <ul>
                  <li>Zoom In</li>
                  <li>Zoom Out</li>
                  <li>Fit on Screen</li>
                  <li>Actual Pixels</li>
                  <li>Print Size</li>
                </ul>
              </div>
            </div>
          )}
        </li>

        {/* Window Menu */}
        <li
          className={activeMenu === 'window' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('window')}
          onMouseLeave={() => toggleMenu(null)}
        >
          Window
          {activeMenu === 'window' && (
            <div className="dropdown-menu">
              <div className="menu-section">
                <ul>
                  <li>Arrange</li>
                  <li>Workspace</li>
                  <li>Actions</li>
                  <li>Adjustments</li>
                  <li>Brush</li>
                  <li>Brush Presets</li>
                  <li>Channels</li>
                  <li>Character</li>
                  <li>Color</li>
                  <li>History</li>
                  <li>Info</li>
                  <li>Layers</li>
                  <li>Navigator</li>
                  <li>Options</li>
                  <li>Paragraph</li>
                  <li>Paths</li>
                  <li>Properties</li>
                  <li>Styles</li>
                  <li>Swatches</li>
                  <li>Timeline</li>
                  <li>Tools</li>
                </ul>
              </div>
            </div>
          )}
        </li>

        {/* Help Menu */}
        <li
          className={activeMenu === 'help' ? 'active' : ''}
          onMouseEnter={() => toggleMenu('help')}
          onMouseLeave={() => toggleMenu(null)}
        >
          Help
          {activeMenu === 'help' && (
            <div className="dropdown-menu">
              <div className="menu-section">
                <ul>
                  <li>ImageBuilder Help</li>
                  <li>Getting Started</li>
                  <li>Tutorials</li>
                  <li>System Info</li>
                  <li>Updates...</li>
                  <li>About ImageBuilder</li>
                </ul>
              </div>
            </div>
          )}
        </li>
      </ul>
    </div>
  );
};

export default MenuBar;

