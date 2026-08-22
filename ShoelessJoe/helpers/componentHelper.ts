import { ScrollView } from "react-native";

export const scrollTo = (view: React.RefObject<ScrollView | null>) => {
  const scrollView = view.current;

  if (scrollView) {
    scrollView.scrollTo({
      y: 0,
      animated: true,
    });
  }
};
