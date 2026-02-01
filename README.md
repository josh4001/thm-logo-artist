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
2. Click "Preview RAPID Code" to view the generated code
3. Use "Copy Code" to copy to clipboard or "Download .mod" for the file
4. The `.mod` file is compatible with ABB RobotStudio

## Importing to ABB RobotStudio

This section explains how to import and test the generated RAPID code in ABB RobotStudio.

### Prerequisites

- ABB RobotStudio 2021 or later (free 30-day trial available)
- A robot controller (real or virtual) with IRC5 or OmniCore
- Basic understanding of RAPID programming

### Step-by-Step Import Guide

#### Step 1: Create a New Station

1. Open RobotStudio
2. Go to **File → New → Solution with Station and Robot Controller**
3. Select your robot model (e.g., IRB 1200, IRB 2600, IRB 4600)
4. Choose **Virtual Controller** for simulation
5. Click **Create**

#### Step 2: Import the RAPID Module

1. In the **Controller** tab, expand your controller in the left panel
2. Navigate to **RAPID → T_ROB1 → Program Modules**
3. Right-click on **Program Modules** and select **Load Module...**
4. Browse to your downloaded `THM_Logo_XXXmm.mod` file
5. Click **Open** to import

#### Step 3: Configure Digital I/O Signals

The program uses two digital output signals for pen control. Configure them:

1. Go to **Controller → Configuration → I/O System**
2. Add the following digital outputs:
   - `doGripperClose` - Signal to lower pen
   - `doGripperOpen` - Signal to raise pen
3. Or modify the code to use your existing I/O configuration

#### Step 4: Define Tool and Work Object

The program includes default definitions, but you may need to adjust:

```rapid
! Tool definition (tPen) - adjust TCP to match your pen/marker tool
PERS tooldata tPen := [TRUE, [[0,0,100], [1,0,0,0]], [0.5, [0,0,50], [1,0,0,0], 0,0,0]];

! Work object (wLogo) - set to your drawing surface origin
PERS wobjdata wLogo := [FALSE, TRUE, "", [[0,0,0], [1,0,0,0]], [[0,0,0], [1,0,0,0]]];
```

To modify in RobotStudio:
1. Go to **Home → Other → Create Tool** for custom tool
2. Go to **Home → Other → Create Work Object** for drawing surface
3. Update the program variables accordingly

#### Step 5: Verify the Program

1. In the RAPID editor, click **Check Program** (Ctrl+Shift+K)
2. Fix any errors (usually I/O signal names)
3. Ensure all procedures are properly linked

#### Step 6: Run Simulation

1. Go to **Simulation → Simulation Setup**
2. Set simulation speed to 25-50% for first run
3. Click **Play** to start simulation
4. Watch the robot trace the THM logo path

### Testing Checklist

| Check | Description |
|-------|-------------|
| ✅ No syntax errors | Program compiles without errors |
| ✅ I/O configured | Digital outputs respond correctly |
| ✅ Tool defined | TCP is at the pen tip |
| ✅ Work object set | Origin is at drawing surface corner |
| ✅ Path verified | Robot follows expected trajectory |
| ✅ No collisions | Robot doesn't hit obstacles |
| ✅ Reach verified | All points are within robot reach |

### Common Issues and Solutions

#### "Unknown identifier" errors
- **Cause**: I/O signals not configured
- **Solution**: Add `doGripperClose` and `doGripperOpen` in I/O configuration, or rename signals in code

#### Robot can't reach all points
- **Cause**: Logo too large or work object poorly positioned
- **Solution**: Reduce `nLogoWidth` variable or reposition work object

#### Pen doesn't lift/lower
- **Cause**: Z-offset too small or I/O not connected
- **Solution**: Increase Z movement in `PenUp`/`PenDown` procedures (default is 5mm)

#### Path is mirrored/rotated
- **Cause**: Work object orientation incorrect
- **Solution**: Adjust work object rotation to match drawing surface

### Adapting for Real Hardware

Before running on a real robot:

1. **Calibrate Tool**: Perform TCP calibration with your actual pen
2. **Set Work Object**: Define work object at actual drawing surface
3. **Test I/O**: Verify gripper/pen signals work correctly
4. **Reduce Speed**: Start with `vDraw := [10, 10, 10, 10]` for safety
5. **Run in Manual Mode**: Test at reduced speed before automatic execution

### Program Structure Reference

```
THM_Logo_Drawing (MODULE)
├── main()              → Entry point, calls all drawing procedures
├── PenDown()           → Lower pen using gripper signal
├── PenUp()             → Raise pen using gripper signal
├── MoveTo(x, y)        → Move to position without drawing
├── DrawTo(x, y)        → Draw line to position
├── DrawRect(...)       → Draw rectangle outline
├── DrawHatch(...)      → Draw diagonal fill pattern
├── DrawBinaryGrid()    → Draw the 5×8 binary matrix
├── DrawSeparator()     → Draw vertical separator line
└── DrawTHMText()       → Draw "THM" letters
```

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
