import { DropdownItem } from "@/models/DropdownItem";
import { currentStyles } from "@/styles/styles";
import { useColorScheme, useWindowDimensions } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

interface ThemedDropdownItemProps {
  onChange: (item: any) => void;
  data: DropdownItem[];
  placeholder?: string;
  value: any;
}

const ThemedDropdown = ({
  onChange,
  data,
  value,
  placeholder = "Select an option",
}: ThemedDropdownItemProps) => {
  const isDarkMode = useColorScheme() === "dark";
  const { width } = useWindowDimensions();
  const styles = currentStyles(width);

  return (
    <Dropdown
      labelField="value"
      valueField="key"
      data={data}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={[
        { backgroundColor: isDarkMode ? "#1A1A1A" : "#FFFFFF" },
        styles.dropDown,
      ]}
      containerStyle={{ backgroundColor: isDarkMode ? "#333" : "#FFF" }}
      itemTextStyle={{ color: isDarkMode ? "#FFF" : "#000" }}
      placeholderStyle={{ color: isDarkMode ? "#BBB" : "#888" }}
      selectedTextStyle={{ color: isDarkMode ? "#FFF" : "#070505" }}
    />
  );
};

export default ThemedDropdown;
