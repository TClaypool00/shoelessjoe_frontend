import { DropdownItem } from "@/models/DropdownItem";
import { StyleSheet, useColorScheme } from "react-native";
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

const styles = StyleSheet.create({
  dropDown: {
    marginHorizontal: 10,
    padding: 10,
    height: 50,
    marginBottom: 20,
  },
});

export default ThemedDropdown;
