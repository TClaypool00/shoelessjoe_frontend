import Button from "@/components/Button";
import MinusButton from "@/components/buttons/MinusButton";
import PlusButton from "@/components/buttons/PlusButton";
import ErrorMessage from "@/components/ErrorMessage";
import BasePage from "@/components/pages/BasePage";
import RequiredStar from "@/components/RequiredStar";
import { ThemedText } from "@/components/themed-text";
import ThemedDropdown from "@/components/ThemedDropdown";
import ThemedNumberInput from "@/components/ThemedNumberInput";
import ThemedTextInput from "@/components/ThemedTextInput";
import { valueIsRequiredMessage } from "@/helpers/valueJSONHelper";
import { DropdownItem } from "@/models/DropdownItem";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";
import { globalStyles } from "@/styles/styles";
import * as ImagePicker from "expo-image-picker";
import React from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import values from "../../../app.json";

export default function CreateScreen() {
  const {
    control,
    setValue,
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<ShoeCollectionModel>();

  const manufacterData: DropdownItem[] = [
    { key: "1", value: "Nick" },
    { key: "2", value: "dssd" },
  ];

  const modelData: DropdownItem[] = [
    { key: "1", value: "Model 1" },
    { key: "2", value: "Model 2" },
  ];

  const footOptionData: DropdownItem[] = [
    { key: "1", value: "Right" },
    { key: "2", value: "Left" },
  ];

  const {
    fields: shoesFields,
    append: appendShoe,
    remove: removeShoe,
  } = useFieldArray({
    control: control,
    name: "shoeViewModel",
  });

  const {
    fields: files,
    append: appendFile,
    remove: removeFile,
  } = useFieldArray({ control: control, name: "files" });

  function addShoe() {
    if (shoesFields.length < 2) {
      appendShoe({});
    }
  }

  function removeFileModel(index: number) {
    setValue(`files.${index}.file.fileName` as const, undefined);
    setValue(`files.${index}.file.uri` as const, undefined);
    setValue(`files.${index}.file.type` as const, undefined);

    removeFile(index);
  }

  function onSubmit(data: ShoeCollectionModel) {
    console.log(data);
  }

  const options: ImagePicker.ImagePickerOptions = {
    mediaTypes: ["images"],
    allowsEditing: true,
    quality: 0.75,
    aspect: [4, 3],
  };

  const pickImage = async (useLibrary?: boolean) => {
    useLibrary ??= true;

    let result;

    if (useLibrary) {
      result = await ImagePicker.launchImageLibraryAsync(options);
    } else {
      await ImagePicker.requestCameraPermissionsAsync();

      result = await ImagePicker.launchCameraAsync(options);
    }

    console.log(result);

    if (!result.canceled && result.assets[0].fileName) {
      const localUri = result.assets[0].uri;
      const filename = localUri.split("/").pop();

      // Infer the type of the image
      const match = /\.(\w+)$/.exec(String(filename));
      const type = match ? `image/${match[1]}` : `image`;

      setValue(
        `files.${files.length - 1}.file.fileName`,
        result.assets[0].fileName,
      );

      setValue(`files.${files.length - 1}.file.uri`, result.assets[0].uri);
      setValue(`files.${files.length - 1}.file.type`, type);
    }
  };

  return (
    <BasePage header="Create shoe">
      <ThemedText style={globalStyles.text}>
        {values.shoeCollection.fields.nickName}
      </ThemedText>
      <Controller
        control={control}
        defaultValue={values.emptyString}
        render={({ field: { onChange, onBlur, value } }) => (
          <ThemedTextInput
            placeHolderValue={values.shoeCollection.fields.nickName}
            styles={globalStyles.input}
            onBlur={onBlur}
            value={value}
            onChange={onChange}
          />
        )}
        name="nickName"
        rules={{
          maxLength: values.dataValidation.maxLength,
        }}
      />
      {errors.nickName && <ErrorMessage message={errors.nickName.message} />}

      <ThemedText style={globalStyles.text}>
        {values.shoeCollection.fields.manufacturer}
        <RequiredStar />
      </ThemedText>
      <Controller
        control={control}
        defaultValue={undefined}
        name="manufactererId"
        render={({ field: { onChange, value } }) => (
          <ThemedDropdown
            data={manufacterData}
            value={value}
            onChange={onChange}
          />
        )}
        rules={{
          required: valueIsRequiredMessage(
            values.shoeCollection.fields.manufacturer,
          ),
        }}
      />
      {errors.manufactererId && (
        <ErrorMessage message={errors.manufactererId.message} />
      )}

      {watch("manufactererId") && (
        <React.Fragment>
          <ThemedText style={globalStyles.text}>
            {values.shoeCollection.fields.model}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={control}
            defaultValue={undefined}
            name="modelId"
            render={({ field: { onChange, value } }) => (
              <ThemedDropdown
                data={modelData}
                value={value}
                onChange={onChange}
              />
            )}
            rules={{
              required: valueIsRequiredMessage(
                values.shoeCollection.fields.manufacturer,
              ),
            }}
          />
          {errors.modelId && <ErrorMessage message={errors.modelId.message} />}
          {watch("modelId") && shoesFields.length < 2 && (
            <PlusButton onPress={addShoe} />
          )}
        </React.Fragment>
      )}
      {shoesFields.map((field, i) => (
        <React.Fragment key={`shoe-${i + 1}`}>
          <ThemedText style={globalStyles.h1}>{`Shoe ${i + 1}`}</ThemedText>
          <MinusButton onPress={() => removeShoe(i)} />
          <ThemedText style={globalStyles.text}>
            {values.shoe.fields.nickName}
          </ThemedText>
          <Controller
            control={control}
            name={`shoeViewModel.${i}.nickName` as const}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue={values.shoe.fields.nickName}
                styles={globalStyles.input}
                onBlur={onBlur}
                value={value}
                onChange={onChange}
              />
            )}
          />
          <ThemedText style={globalStyles.text}>
            {values.shoe.fields.size}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={control}
            name={`shoeViewModel.${i}.size` as const}
            rules={{
              required: valueIsRequiredMessage(values.shoe.fields.size, i),
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedNumberInput
                placeHolderValue={values.shoe.fields.size}
                styles={globalStyles.input}
                onBlur={onBlur}
                value={value}
                onChange={onChange}
              />
            )}
          />

          <ThemedText style={globalStyles.text}>
            {values.shoe.fields.footOption}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={control}
            name={`shoeViewModel.${i}.footOptionId` as const}
            rules={{
              required: valueIsRequiredMessage(
                values.shoe.fields.footOption,
                i,
              ),
            }}
            render={({ field: { onChange, value } }) => (
              <ThemedDropdown
                data={footOptionData}
                value={value}
                onChange={onChange}
              />
            )}
          />
        </React.Fragment>
      ))}

      <Button buttonText="Add a File" onPress={() => appendFile({})} />

      {files.map((field, i) => (
        <React.Fragment key={`file-${i + 1}`}>
          <ThemedText style={globalStyles.h1}>{`File ${i + 1}`}</ThemedText>
          <MinusButton onPress={() => removeFileModel(i)} />
          <ThemedText style={globalStyles.text}>
            {values.file.fields.file}
          </ThemedText>
          <Controller
            control={control}
            name={`files.${i}.file` as const}
            rules={{
              required: valueIsRequiredMessage(values.file.fields.file, i),
            }}
            render={({ field: { value, onChange } }) => (
              <>
                {watch(`files.${i}.file.fileName` as const) && (
                  <ThemedText style={globalStyles.text}>
                    {watch(`files.${i}.file.fileName` as const)}
                  </ThemedText>
                )}
                <Button
                  buttonText={
                    watch(`files.${i}.file.fileName` as const)
                      ? "Change File"
                      : "Pick a File"
                  }
                  onPress={() => pickImage()}
                />
              </>
            )}
          />
        </React.Fragment>
      ))}

      {shoesFields.length === 2 && (
        <Button buttonText="Submit" onPress={handleSubmit(onSubmit)} />
      )}
    </BasePage>
  );
}
