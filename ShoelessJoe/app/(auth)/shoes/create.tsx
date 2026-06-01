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
import { isDesktop, isMobile } from "@/helpers/demisionHelper";
import { valueIsRequiredMessage } from "@/helpers/valueJSONHelper";
import { DropdownItem } from "@/models/DropdownItem";
import { FileModel } from "@/models/FileModel";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";
import { mobileStyles } from "@/styles/styles";
import { Checkbox } from "expo-checkbox";
import * as ImagePicker from "expo-image-picker";
import React from "react";
import {
  Control,
  Controller,
  FieldArrayMethodProps,
  useFieldArray,
  useForm,
  UseFormWatch,
} from "react-hook-form";
import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import values from "../../../app.json";

interface FileComponentProps {
  readonly appendFile: (
    value: FileModel | FileModel[],
    options?: FieldArrayMethodProps,
  ) => void;
  readonly files: FileModel[];
  readonly removeFileModel: (index: number) => void;
  readonly control: Control<ShoeCollectionModel, any, ShoeCollectionModel>;
  readonly watch: UseFormWatch<ShoeCollectionModel>;
  readonly pickImage: (index: number, useLibrary?: boolean) => void;
  readonly width: number;
}

export default function CreateScreen() {
  const {
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<ShoeCollectionModel>();

  const { width, height } = useWindowDimensions();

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

  const pickImage = async (index: number, useLibrary?: boolean) => {
    useLibrary ??= true;

    let result;

    if (useLibrary) {
      result = await ImagePicker.launchImageLibraryAsync(options);
    } else {
      await ImagePicker.requestCameraPermissionsAsync();

      result = await ImagePicker.launchCameraAsync(options);
    }

    if (!result.canceled && result.assets[0].fileName) {
      const localUri = result.assets[0].uri;
      const filename = localUri.split("/").pop();

      // Infer the type of the image
      const match = /\.(\w+)$/.exec(String(filename));
      const type = match ? `image/${match[1]}` : `image`;

      setValue(`files.${index}.file.fileName`, result.assets[0].fileName);

      setValue(`files.${index}.file.uri`, result.assets[0].uri);
      setValue(`files.${index}.file.type`, type);
    }
  };

  const createStyles = StyleSheet.create({
    centeredDivs: {
      ...mobileStyles.centeredDivs,
      paddingHorizontal: isDesktop(width) ? 75 : 50,
    },
  });

  return (
    <BasePage header="Create shoe">
      {/* Parent Container */}
      <View
        style={
          isMobile(width)
            ? undefined
            : [
                mobileStyles.pageContainer,
                isDesktop(width)
                  ? { width: "80%", marginHorizontal: "auto" }
                  : null,
              ]
        }
      >
        {/* 1st child container */}
        <View style={isMobile(width) ? null : createStyles.centeredDivs}>
          <ThemedText style={mobileStyles.text}>
            {values.shoeCollection.fields.nickName}
          </ThemedText>
          <Controller
            control={control}
            defaultValue={values.emptyString}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue={values.shoeCollection.fields.nickName}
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
          {errors.nickName && (
            <ErrorMessage message={errors.nickName.message} />
          )}

          <ThemedText style={mobileStyles.text}>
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

          {!isMobile(width) && (
            <View style={{ height: height * 0.5 }}>
              <ScrollView nestedScrollEnabled={true}>
                <FileComponent
                  appendFile={appendFile}
                  files={files}
                  width={width}
                  removeFileModel={removeFileModel}
                  control={control}
                  watch={watch}
                  pickImage={pickImage}
                />
              </ScrollView>
            </View>
          )}
        </View>

        {/* 2nd child container */}
        <View style={isMobile(width) ? undefined : createStyles.centeredDivs}>
          {watch("manufactererId") && (
            <React.Fragment>
              <ThemedText style={mobileStyles.text}>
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
              {errors.modelId && (
                <ErrorMessage message={errors.modelId.message} />
              )}
              {watch("modelId") && shoesFields.length < 2 && (
                <PlusButton onPress={addShoe} />
              )}
            </React.Fragment>
          )}
          {shoesFields.map((field, i) => (
            <React.Fragment key={`shoe-${i + 1}`}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <ThemedText
                  style={[mobileStyles.h1, { marginRight: 8 }]}
                >{`Shoe ${i + 1}`}</ThemedText>
                <MinusButton onPress={() => removeShoe(i)} />
              </View>
              <View
                style={
                  isDesktop(width)
                    ? { flexDirection: "row", alignItems: "center" }
                    : undefined
                }
              >
                {!isDesktop(width) && (
                  <ThemedText style={mobileStyles.text}>
                    {values.shoe.fields.nickName}
                  </ThemedText>
                )}
                <Controller
                  control={control}
                  name={`shoeViewModel.${i}.nickName` as const}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <ThemedTextInput
                      placeHolderValue={values.shoe.fields.nickName}
                      onBlur={onBlur}
                      value={value}
                      onChange={onChange}
                    />
                  )}
                />
                {!isDesktop(width) && (
                  <ThemedText style={mobileStyles.text}>
                    {values.shoe.fields.size}
                    <RequiredStar />
                  </ThemedText>
                )}
                <Controller
                  control={control}
                  name={`shoeViewModel.${i}.size` as const}
                  rules={{
                    required: valueIsRequiredMessage(
                      values.shoe.fields.size,
                      i,
                    ),
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <>
                      <ThemedNumberInput
                        placeHolderValue={values.shoe.fields.size}
                        onBlur={onBlur}
                        value={value}
                        styles={
                          isDesktop(width) ? { marginLeft: 10 } : undefined
                        }
                        onChange={onChange}
                      />
                      {isDesktop(width) && <RequiredStar />}
                    </>
                  )}
                />
              </View>

              <ThemedText style={mobileStyles.text}>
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

          {isMobile(width) && (
            <FileComponent
              appendFile={appendFile}
              files={files}
              removeFileModel={removeFileModel}
              control={control}
              width={width}
              watch={watch}
              pickImage={pickImage}
            />
          )}

          {shoesFields.length === 2 && (
            <Button buttonText="Submit" onPress={handleSubmit(onSubmit)} />
          )}
        </View>
      </View>
    </BasePage>
  );
}

function FileComponent({
  appendFile,
  files,
  removeFileModel,
  control,
  watch,
  pickImage,
  width,
}: FileComponentProps) {
  return (
    <>
      <Button buttonText="Add a File" onPress={() => appendFile({})} />

      {files.map((field, i) => (
        <React.Fragment key={`file-${i + 1}`}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <MinusButton onPress={() => removeFileModel(i)} />
            <ThemedText
              style={[
                mobileStyles.h1,
                isMobile(width) ? { marginLeft: 8 } : { width: 180 },
              ]}
            >
              {"File Name: "}
              {watch(`files.${i}.file.fileName` as const)
                ? watch(`files.${i}.file.fileName` as const)
                : `${i + 1}`}
            </ThemedText>
            {!isMobile(width) && (
              <Button
                buttonText={
                  watch(`files.${i}.file.fileName` as const)
                    ? "Change File"
                    : "Pick a File"
                }
                buttonTextStyles={{ fontSize: 12 }}
                onPress={() => pickImage(i)}
                buttonStyles={{
                  height: 40,
                  marginBottom: 25,
                  marginLeft: 10,
                }}
                viewStyles={{ alignItems: "flex-start" }}
              />
            )}
          </View>
          <Controller
            control={control}
            name={`files.${i}.file` as const}
            rules={{
              required: valueIsRequiredMessage(values.file.fields.file, i),
            }}
            render={({ field: { value, onChange } }) => (
              <Controller
                control={control}
                defaultValue={false}
                name={`files.${i}.isPrimaryPhoto` as const}
                render={({ field: { value, onChange } }) => (
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <ThemedText style={{ marginRight: 8 }}>
                      Primary Photo:
                    </ThemedText>
                    <Checkbox value={value} onValueChange={onChange} />
                  </View>
                )}
              />
            )}
          />
          {isMobile(width) && (
            <Button
              buttonText={
                watch(`files.${i}.file.fileName` as const)
                  ? "Change File"
                  : "Pick a File"
              }
              onPress={() => pickImage(i)}
            />
          )}
        </React.Fragment>
      ))}
    </>
  );
}
