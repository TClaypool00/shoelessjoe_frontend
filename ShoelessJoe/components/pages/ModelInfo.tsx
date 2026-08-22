import { getErrors } from "@/helpers/axiosHelper";
import { useAuth } from "@/helpers/context/AuthProvider";
import { valueIsRequiredMessage } from "@/helpers/valueJSONHelper";
import { ManufacturerModel } from "@/models/ManufactureModel";
import { ModelModel } from "@/models/ModelModel";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";
import { createModelAsync, updateModelAsync } from "@/services/ModelService";
import { desktopStyles, mobileStyles } from "@/styles/styles";
import { Checkbox } from "expo-checkbox";
import React, { useEffect } from "react";
import { Controller, useForm, UseFormSetValue } from "react-hook-form";
import { View } from "react-native";
import values from "../../app.json";
import Button from "../Button";
import ErrorMessage from "../ErrorMessage";
import RequiredStar from "../RequiredStar";
import { ThemedText } from "../themed-text";
import ThemedDropdown from "../ThemedDropdown";
import ThemedTextInput from "../ThemedTextInput";

interface ModelInfoProps {
  readonly setShowModelModal?: React.Dispatch<React.SetStateAction<boolean>>;
  readonly create?: boolean;
  readonly setModelDropDown?: React.Dispatch<
    React.SetStateAction<ModelModel[]>
  >;
  readonly manufacterDropDown?: ManufacturerModel[];
  readonly manufacterId?: number;
  readonly setShoeCollectionValue?: UseFormSetValue<ShoeCollectionModel>;
  readonly setNoModelsFoundMessage?: React.Dispatch<
    React.SetStateAction<string>
  >;
}

const ModelInfo = ({
  setShowModelModal,
  create = true,
  setModelDropDown,
  manufacterDropDown,
  manufacterId,
  setShoeCollectionValue,
  setNoModelsFoundMessage,
}: ModelInfoProps) => {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ModelModel>();
  const heading = (create ? "Create" : "Update") + " Model";
  const { setErrors } = useAuth();

  const onSubmit = async (data: ModelModel) => {
    let result: ModelModel;
    try {
      if (create) {
        result = await createModelAsync(data);
      } else {
        result = await updateModelAsync(0, data);
      }
    } catch (error: any) {
      setErrors(getErrors(error));
    }

    if (setModelDropDown) {
      setModelDropDown((prevArray) => [...prevArray, result]);

      if (setNoModelsFoundMessage) {
        setNoModelsFoundMessage(values.defaultValues.string);
      }
    }

    if (setShowModelModal) {
      setShowModelModal(false);
    }
  };

  useEffect(() => {
    function fillData() {
      setValue("isActive", true);
    }

    if (manufacterId) {
      setValue("manufacturerId", manufacterId);
    }

    fillData();
  }, [manufacterId, setValue]);

  return (
    <>
      {setShowModelModal && (
        <Button
          buttonText="Close"
          onPress={() => setShowModelModal(false)}
          buttonStyles={{ width: "100%", marginTop: 20 }}
        />
      )}
      <ThemedText style={mobileStyles.h1}>{heading}</ThemedText>
      <ThemedText>
        Model Name
        <RequiredStar />
      </ThemedText>
      <Controller
        name="name"
        control={control}
        defaultValue={values.defaultValues.string}
        rules={{ required: valueIsRequiredMessage("Manufacturer Name") }}
        render={({ field: { onChange, onBlur, value } }) => (
          <ThemedTextInput
            placeHolderValue="Model Name"
            onBlur={onBlur}
            onChange={onChange}
            value={value}
            styles={{ width: "100%", maxWidth: 300 }}
          />
        )}
      />
      {errors.manufacturerName && (
        <ErrorMessage
          styles={{ fontSize: 13 }}
          message={errors.manufacturerName.message}
        />
      )}

      <ThemedText>
        Manufacter <RequiredStar />
      </ThemedText>
      {manufacterDropDown && (
        <Controller
          control={control}
          defaultValue={undefined}
          name="manufacturerId"
          render={({ field: { onChange, value } }) => (
            <ThemedDropdown
              data={manufacterDropDown}
              value={value}
              onChange={(item: ManufacturerModel) => {
                onChange(item.manufacturerId);
                if (setShoeCollectionValue) {
                  setShoeCollectionValue("manufacturerId", item.manufacturerId);
                }
              }}
              labelField="manufacturerName"
              valueField="manufacturerId"
              dropDownStyles={{ width: "100%", maxWidth: 300 }}
            />
          )}
          rules={{
            required: valueIsRequiredMessage(
              values.shoeCollection.fields.manufacturer,
            ),
          }}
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

export default ModelInfo;
