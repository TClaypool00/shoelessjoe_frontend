import { currentStyles } from "@/styles/styles";
import {
  StyleProp,
  useColorScheme,
  useWindowDimensions,
  ViewStyle,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";

interface ThemedDropdownItemProps {
  readonly onChange: (item: any) => void;
  readonly data: any[];
  readonly placeholder?: string;
  readonly value: any;
  readonly dropDownStyles?: StyleProp<ViewStyle>;
  readonly labelField: string | number | symbol;
  readonly valueField?: string | number | symbol;
}

const ThemedDropdown = ({
  onChange,
  data,
  value,
  placeholder = "Select an option",
  dropDownStyles,
  labelField,
  valueField = labelField,
}: ThemedDropdownItemProps) => {
  const isDarkMode = useColorScheme() === "dark";
  const { width } = useWindowDimensions();
  const styles = currentStyles(width);

  return (
    <Dropdown
      labelField={labelField}
      valueField={valueField}
      data={data}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={[
        dropDownStyles,
        styles.dropDown,
        { backgroundColor: isDarkMode ? "#1A1A1A" : "#FFFFFF" },
      ]}
      containerStyle={{ backgroundColor: isDarkMode ? "#333" : "#FFF" }}
      itemTextStyle={{ color: isDarkMode ? "#FFF" : "#000" }}
      placeholderStyle={{ color: isDarkMode ? "#BBB" : "#888" }}
      selectedTextStyle={{ color: isDarkMode ? "#FFF" : "#070505" }}
      activeColor={isDarkMode ? "#000" : "#FFF"}
    />
  );
};

export default ThemedDropdown;
