# THM Logo Visualizer

A web-based robot drawing path simulator for the THM (Technische Hochschule Mittelhessen) logo. This tool visualizes how an industrial robot would draw the THM logo and exports ABB RobotStudio compatible RAPID code.

## Features

- **Interactive Visualization**: Watch the robot drawing path in real-time with adjustable speed
- **Dynamic Configuration**: Adjust logo width (10mm - 500mm), display scale, and animation speed
- **Color Selection**: Choose between THM brand colors (Green, Red, Blue, Black)
- **Department Presets**: Pre-configured binary patterns for THM departments (MNI, IEM, ME, WI, LSE)
- **Custom Patterns**: Click cells to toggle between colored (hatched) and gray (outline) states
- **RAPID Export**: Generate downloadable .mod files compatible with ABB RobotStudio

## Running in VS Code or Other IDEs

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- A code editor (VS Code, WebStorm, etc.)

### Step 1: Clone or Download the Project

```bash
# If using Git
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>

# Or download and extract the ZIP file
```

### Step 2: Install Dependencies

Open a terminal in the project root directory and run:

```bash
npm install
```

### Step 3: Start the Development Server

```bash
npm run dev
```

The application will start and be available at `http://localhost:8080`

### Step 4: Open in Browser

Open your web browser and navigate to:
```
http://localhost:8080
```

## Usage Guide

### Basic Controls

1. **Start Drawing**: Click the "Start Drawing" button to begin the animation
2. **Pause/Resume**: Click the same button to pause or resume
3. **Reset**: Click the reset button (↻) to restart from the beginning

### Configuration Options

| Control | Description | Range |
|---------|-------------|-------|
| Logo Width | Physical width in millimeters | 10mm - 500mm |
| Display Scale | Visual zoom level | 0.5x - 2.0x |
| Draw Speed | Animation playback speed | 0.5x - 3.0x |
| Color | THM brand color selection | Green, Red, Blue, Black |

### Department Presets

Select a department from the dropdown to load its binary pattern:
- **THM Default**: Standard THM pattern
- **MNI (Informatik)**: Computer Science department
- **IEM (Engineering)**: Engineering department
- **ME (Maschinenbau)**: Mechanical Engineering department
- **WI (Wirtschaft)**: Business department
- **LSE (Life Science)**: Life Science Engineering department

### Custom Patterns

- Click any cell in the 5×8 binary matrix to toggle between:
  - **Colored (hatched)**: Robot draws outline + diagonal fill lines
  - **Gray (outline only)**: Robot draws only the cell outline
- Use the "Reset" button to restore the default pattern

### Exporting RAPID Code

1. Configure your desired settings (width, color, pattern)
2. Click "Export RAPID Code"
3. A `.mod` file will download with your robot program

## Project Structure

```
src/
├── components/
│   ├── BinaryCodeGrid.tsx    # 5×8 binary grid visualization
│   ├── BinaryMatrixEditor.tsx # Pattern editor with presets
│   ├── ColorPicker.tsx       # Color selection component
│   ├── ControlPanel.tsx      # Main control interface
│   ├── LogoVisualizer.tsx    # Main visualizer component
│   ├── SeparatorLine.tsx     # Vertical separator line
│   └── THMText.tsx           # THM text rendering
├── lib/
│   └── rapidExport.ts        # RAPID code generation logic
└── pages/
    └── Index.tsx             # Main page
```

## Technologies Used

- **React** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - UI component library
- **Lucide React** - Icon library

## Building for Production

To create a production build:

```bash
npm run build
```

The output will be in the `dist/` directory.

## Troubleshooting

### Port 8080 is already in use

Edit `vite.config.ts` and change the port:
```typescript
server: {
  port: 3000, // or any available port
}
```

### Dependencies fail to install

Try clearing the npm cache:
```bash
npm cache clean --force
npm install
```

### Animation is choppy

- Reduce the display scale
- Close other browser tabs
- Try a different browser (Chrome recommended)

## License

This project is for educational purposes as part of a robotics module at THM.
