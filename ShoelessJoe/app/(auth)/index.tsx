import BasePage from "@/components/pages/BasePage";
import { useAuth } from "@/helpers/context/AuthProvider";
import { HomeScreenProps } from "@/models/TopTabParamList ";
import { useEffect } from "react";
import values from "../../app.json";

const Index = ({ navigation }: HomeScreenProps) => {
  const { clearErrors } = useAuth();

  useEffect(() => {
    clearErrors();
  }, [clearErrors]);

  return <BasePage header={values.home.title}></BasePage>;
};

export default Index;
