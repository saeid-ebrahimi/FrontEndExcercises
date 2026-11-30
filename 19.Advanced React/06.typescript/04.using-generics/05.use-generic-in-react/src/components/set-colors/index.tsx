import ColorName from "./color-name"; // Importing the ColorName component
import HexToCMYK from "./to-cmyk"; // Importing the HexToCMYK component
import HexToHSL from "./to-hsl"; // Importing the HexToHSL component
import HexToHSV from "./to-hsv"; // Importing the HexToHSV component
import HexToRGB from "./to-rgb"; // Importing the HexToRGB component

const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "1rem",
};



const SetColors = () => {

  return (
    <div style={containerStyle}>
      {/* Display the title */}
      <h3>Set Colors</h3>
      {/* Display the HexToRGB component */}
      <HexToRGB />
      {/* Display the HexToHSL component */}
      <HexToHSL />
      {/* Display the HexToHSV component */}
      <HexToHSV />
      {/* Display the HexToCMYK component */}
      <HexToCMYK />
      {/* Display the ColorName component */}
      <ColorName />
    </div>
  );
};

export default SetColors;
