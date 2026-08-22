import { getErrors } from "@/helpers/axiosHelper";
import { useAuth } from "@/helpers/context/AuthProvider";
import { valueIsRequiredMessage } from "@/helpers/valueJSONHelper";
import { ManufacturerModel } from "@/models/ManufactureModel";
import {
  createManufacturerAsync,
  updateManufacturerAsync,
} from "@/services/ManufacturerService";
import { desktopStyles, mobileStyles } from "@/styles/styles";
import { Checkbox } from "expo-checkbox";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import values from "../../app.json";
import Button from "../Button";
import ErrorMessage from "../ErrorMessage";
import RequiredStar from "../RequiredStar";
import { ThemedText } from "../themed-text";
import ThemedTextInput from "../ThemedTextInput";

interface ManufacterInfoProps {
  readonly setShowManufacterModal?: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  readonly create?: boolean;
  readonly setManufacterDropDown?: React.Dispatch<
    React.SetStateAction<ManufacturerModel[]>
  >;
  readonly setNoManufactersFoundMessage?: React.Dispatch<
    React.SetStateAction<string>
  >;
}

const ManufacterInfo = ({
  setShowManufacterModal,
  create = true,
  setManufacterDropDown,
  setNoManufactersFoundMessage,
}: ManufacterInfoProps) => {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ManufacturerModel>();
  const heading = (create ? "Create" : "Update") + " Manufacter";
  const { setErrors } = useAuth();

  async function onSubmit(data: ManufacturerModel) {
    let result;
    try {
      if (create) {
        result = await createManufacturerAsync(data);
      } else {
        result = await updateManufacturerAsync(0, data);
      }
    } catch (error: any) {
      setErrors(getErrors(error));
    }

    if (result && setManufacterDropDown) {
      setManufacterDropDown((prevArray) => [...prevArray, result]);
      if (setNoManufactersFoundMessage) {
        setNoManufactersFoundMessage(values.defaultValues.string);
      }
    }

    if (setShowManufacterModal) {
      setShowManufacterModal(false);
    }
  }

  useEffect(() => {
    const fillData = () => {
      setValue("isActive", true);
    };

    fillData();
  }, [setValue]);

  return (
    <>
      {setShowManufacterModal && (
        <Button
          buttonText="Close"
          onPress={() => setShowManufacterModal(false)}
          buttonStyles={{ width: "100%", marginTop: 20 }}
        />
      )}
      <ThemedText style={mobileStyles.h1}>{heading}</ThemedText>
      <ThemedText>
        Manufacter Name
        <RequiredStar />
      </ThemedText>
      <Controller
        name="manufacturerName"
        control={control}
        defaultValue={values.defaultValues.string}
        rules={{ required: valueIsRequiredMessage("Manufacturer Name") }}
        render={({ field: { onChange, onBlur, value } }) => (
          <ThemedTextInput
            placeHolderValue="Manufacter Name"
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          />
        )}
      />
      {errors.manufacturerName && (
        <ErrorMessage
          styles={{ fontSize: 13 }}
          message={errors.manufacturerName.message}
        />
      )}
      {create === false && (
        <Controller
          name="isActive"
          control={control}
          defaultValue={true}
          render={({ field: { onChange, value } }) => (
            <View
              style={[desktopStyles.sideBySide, { justifyContent: "center" }]}
            >
              <ThemedText style={{ marginRight: 8 }}>Active?</ThemedText>
              <Checkbox value={value} onValueChange={onChange} />
            </View>
          )}
        />
      )}

      <Button
        buttonText="Submit"
        onPress={handleSubmit(onSubmit)}
        buttonStyles={{ width: "100%", marginTop: 20 }}
      />
    </>
  );
};

export default ManufacterInfo;
