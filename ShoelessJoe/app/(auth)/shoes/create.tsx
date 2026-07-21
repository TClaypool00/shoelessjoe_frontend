import BasePage from "@/components/pages/BasePage";
import ShoeInfo from "@/components/shoes/ShoeInfo";
import { CreateShoesProps } from "@/models/TopTabParamList ";
import React from "react";
import values from "../../../app.json";

export default function CreateScreen({
  navigation,
}: Readonly<CreateShoesProps>) {
  return (
    <BasePage header={values.shoe.pages.create}>
      <ShoeInfo />
    </BasePage>
  );
}
