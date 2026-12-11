const DarkModeToggle = ({ isDarkMode, onToggle }) => {
  return (
    <button type="button" className="toggle-button" onClick={onToggle}>
      Toggle {isDarkMode ? "Light" : "Dark"} Mode
    </button>
  );
};

export default DarkModeToggle;
