import Button from "@/components/Button";
import MinusButton from "@/components/buttons/MinusButton";
import PlusButton from "@/components/buttons/PlusButton";
import ErrorMessage from "@/components/ErrorMessage";
import Modal from "@/components/Modal";
import BasePage from "@/components/pages/BasePage";
import ManufacterInfo from "@/components/pages/ManufacterInfo";
import ModelInfo from "@/components/pages/ModelInfo";
import RequiredStar from "@/components/RequiredStar";
import { ThemedText } from "@/components/themed-text";
import ThemedDropdown from "@/components/ThemedDropdown";
import ThemedNumberInput from "@/components/ThemedNumberInput";
import ThemedTextInput from "@/components/ThemedTextInput";
import { getErrors } from "@/helpers/axiosHelper";
import { useAuth } from "@/helpers/context/AuthProvider";
import { isLargerThanTablet, isMobile } from "@/helpers/demisionHelper";
import { valueIsRequiredMessage } from "@/helpers/valueJSONHelper";
import { FileModel } from "@/models/FileModel";
import { FootOptionModel } from "@/models/FootOptionModel";
import { ManufacturerModel } from "@/models/ManufactureModel";
import { ModelModel } from "@/models/ModelModel";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";
import { CreateShoesProps } from "@/models/TopTabParamList ";
import { getActiveFootOptionsAsync } from "@/services/FootOptionService";
import { getActiveManufacturersAsync } from "@/services/ManufacturerService";
import { getActiveModelsAsync } from "@/services/ModelService";
import { currentStyles, desktopStyles, mobileStyles } from "@/styles/styles";
import { Checkbox } from "expo-checkbox";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import {
  Control,
  Controller,
  FieldArrayMethodProps,
  useFieldArray,
  useForm,
  UseFormWatch,
} from "react-hook-form";
import { ScrollView, useWindowDimensions, View } from "react-native";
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

export default function CreateScreen({ navigation }: CreateShoesProps) {
  const {
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<ShoeCollectionModel>();

  const { width, height } = useWindowDimensions();
  const { setErrors, clearErrors } = useAuth();
  const [showManufacterModal, setShowManufacterModal] = useState(false);
  const [showModelModal, setShowModelModal] = useState(false);
  const [manufacterDropDown, setManufacterDropDown] = useState<
    ManufacturerModel[]
  >([]);
  const [footOptionsDropDown, setFootOptionsDropDown] = useState<
    FootOptionModel[]
  >([]);
  const [modelDropDown, setModelDropDown] = useState<ModelModel[]>([]);
  const [noManufactersFoundMessage, setNoManufactersFoundMessage] = useState(
    values.emptyString,
  );
  const [noModelsFoundMessage, setNoModelsFoundMessage] = useState(
    values.emptyString,
  );

  const styles = currentStyles(width);

  const {
    fields: shoesFields,
    append: appendShoe,
    remove: removeShoe,
  } = useFieldArray({
    control: control,
    name: "shoeViewModels",
  });

  const {
    fields: files,
    append: appendFile,
    remove: removeFile,
  } = useFieldArray({ control: control, name: "files" });

  async function addShoe() {
    if (shoesFields.length < 2) {
      appendShoe({});
    }

    if (footOptionsDropDown.length === 0) {
      clearErrors();

      try {
        let result = await getActiveFootOptionsAsync();
        setFootOptionsDropDown(result);
      } catch (error: any) {
        setErrors(getErrors(error));
      }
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

    if (useLibrary === true) {
      result = await ImagePicker.launchImageLibraryAsync(options);
    } else {
      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (permission.granted === false) {
        clearErrors();

        setErrors(["Permission is required"]);
      }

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

  async function handelManufacterDropDownChange(item: ManufacturerModel) {
    clearErrors();
    setModelDropDown([]);

    let response;

    try {
      response = await getActiveModelsAsync({
        manufacturerId: item.manufacturerId,
      });
      setModelDropDown(response);
      setNoModelsFoundMessage(values.emptyString);
    } catch (error: any) {
      console.log(error);
      if (error.statusCode === 404) {
        setNoModelsFoundMessage(error.message);
      } else {
        setErrors(getErrors(error));
      }
    }
  }

  useEffect(() => {
    async function getManufacturersDropdown() {
      try {
        const response = await getActiveManufacturersAsync();
        setManufacterDropDown(response);
      } catch (error: any) {
        if (error.statusCode === 404) {
          setNoManufactersFoundMessage(error.message);
        } else {
          setErrors(getErrors(error));
        }
      }
    }

    function fillData() {
      setValue("isActive", true);
      setValue("dateCreated", undefined);
    }

    clearErrors();
    getManufacturersDropdown();
    fillData();
  }, [setErrors, clearErrors, setValue]);

  return (
    <BasePage header="Create shoe">
      {/* Manufacter create modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showManufacterModal}
        onRequestClose={() => {
          setShowManufacterModal(!showManufacterModal);
        }}
      >
        <ManufacterInfo
          setShowManufacterModal={setShowManufacterModal}
          setManufacterDropDown={setManufacterDropDown}
          setNoManufactersFoundMessage={setNoManufactersFoundMessage}
        />
      </Modal>

      {/* Model create modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showModelModal}
        onRequestClose={() => {
          setShowModelModal(!showModelModal);
        }}
      >
        <ModelInfo
          setShowModelModal={setShowModelModal}
          setModelDropDown={setModelDropDown}
          manufacterDropDown={manufacterDropDown}
          manufacterId={watch("manufactererId")}
          setNoModelsFoundMessage={setNoModelsFoundMessage}
        />
      </Modal>
      {/* Parent Container */}
      <View style={styles.pageContainer}>
        {/* 1st child container */}
        <View style={styles.centeredDivs}>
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
          <View
            style={[
              styles.sideBySide,
              isLargerThanTablet(width) ? { width: width } : undefined,
            ]}
          >
            {noManufactersFoundMessage === values.emptyString ? (
              <Controller
                control={control}
                defaultValue={undefined}
                name="manufactererId"
                render={({ field: { onChange, value } }) => (
                  <ThemedDropdown
                    data={manufacterDropDown}
                    value={value}
                    onChange={(item: ManufacturerModel) => {
                      onChange(item.manufacturerId);
                      handelManufacterDropDownChange(item);
                    }}
                    labelField="manufacturerName"
                    valueField="manufacturerId"
                    dropDownStyles={styles.sideBySideChild}
                  />
                )}
                rules={{
                  required: valueIsRequiredMessage(
                    values.shoeCollection.fields.manufacturer,
                  ),
                }}
              />
            ) : (
              <ThemedText style={mobileStyles.text}>
                {noManufactersFoundMessage}
              </ThemedText>
            )}
            <Button
              buttonText="Add Manufacter"
              onPress={() => setShowManufacterModal(true)}
              buttonStyles={[styles.alignLeft, styles.sideBySideChild]}
            />
          </View>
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
        <View style={[styles.centeredDivs, styles.centeredDivsMarginTop]}>
          {watch("manufactererId") && (
            <React.Fragment>
              <ThemedText style={mobileStyles.text}>
                {values.shoeCollection.fields.model}
                <RequiredStar />
              </ThemedText>
              <View style={[styles.sideBySide]}>
                {noModelsFoundMessage === values.emptyString ? (
                  <Controller
                    control={control}
                    defaultValue={undefined}
                    name="modelId"
                    render={({ field: { onChange, value } }) => (
                      <ThemedDropdown
                        data={modelDropDown}
                        value={value}
                        onChange={(item: ModelModel) => {
                          onChange(item.modelId);
                        }}
                        labelField="name"
                        valueField="modelId"
                        dropDownStyles={styles.secondSideBySideChild}
                      />
                    )}
                    rules={{
                      required: valueIsRequiredMessage(
                        values.shoeCollection.fields.manufacturer,
                      ),
                    }}
                  />
                ) : (
                  <ThemedText style={mobileStyles.text}>
                    {noModelsFoundMessage}
                  </ThemedText>
                )}
                <Button
                  buttonText="Add Model"
                  onPress={() => setShowModelModal(true)}
                  buttonStyles={[
                    styles.alignLeft,
                    styles.secondSideBySideChild,
                  ]}
                />
              </View>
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
              <View style={styles.sideBySide}>
                <ThemedText
                  style={[mobileStyles.h1, { marginRight: 8 }]}
                >{`Shoe ${i + 1}`}</ThemedText>
                <MinusButton onPress={() => removeShoe(i)} />
              </View>
              <View style={styles.sideBySide}>
                <ThemedText
                  style={[mobileStyles.text, styles.sideBySideChildText]}
                >
                  {values.shoe.fields.nickName}
                </ThemedText>
                <Controller
                  control={control}
                  name={`shoeViewModels.${i}.nickName` as const}
                  defaultValue={values.emptyString}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <ThemedTextInput
                      placeHolderValue={values.shoe.fields.nickName}
                      onBlur={onBlur}
                      value={value}
                      onChange={onChange}
                      styles={styles.sideBySideChild}
                    />
                  )}
                />
                <ThemedText
                  style={[mobileStyles.text, styles.sideBySideChildText]}
                >
                  {values.shoe.fields.size}
                  <RequiredStar />
                </ThemedText>
                <Controller
                  control={control}
                  defaultValue={0}
                  name={`shoeViewModels.${i}.size` as const}
                  rules={{
                    required: valueIsRequiredMessage(values.shoe.fields.size),
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <>
                      <ThemedNumberInput
                        placeHolderValue={values.shoe.fields.size}
                        onBlur={onBlur}
                        value={value}
                        styles={styles.sideBySideChild}
                        onChange={onChange}
                      />
                      <RequiredStar styles={styles.showOnlyOnPhones} />
                    </>
                  )}
                />
                {errors.shoeViewModels?.[i]?.size && (
                  <ErrorMessage
                    message={errors.shoeViewModels?.[i].size.message}
                  />
                )}
                <ThemedText
                  style={[mobileStyles.text, styles.sideBySideChildText]}
                >
                  {values.shoe.fields.footOption}
                  <RequiredStar />
                </ThemedText>
                <Controller
                  control={control}
                  defaultValue={undefined}
                  name={`shoeViewModels.${i}.footOptionId` as const}
                  rules={{
                    required: valueIsRequiredMessage(
                      values.shoe.fields.footOption,
                    ),
                  }}
                  render={({ field: { onChange, value } }) => (
                    <>
                      <ThemedDropdown
                        data={footOptionsDropDown}
                        value={value}
                        onChange={(item: FootOptionModel) => {
                          onChange(item.footOptionId);
                        }}
                        valueField="footOptionId"
                        labelField="name"
                        placeholder="Select a foot option"
                      />
                      <RequiredStar styles={styles.showOnlyOnPhones} />
                    </>
                  )}
                />
                {errors.shoeViewModels?.[i]?.footOptionId && (
                  <ErrorMessage
                    message={errors.shoeViewModels?.[i].footOptionId.message}
                  />
                )}
              </View>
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

          {shoesFields.length > 0 && (
            <Button
              buttonText="Submit"
              onPress={handleSubmit(onSubmit)}
              buttonStyles={{ marginTop: 80 }}
            />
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
  const styles = currentStyles(width);

  return (
    <>
      <Button
        buttonStyles={[styles.marginBottom, { marginTop: 50 }]}
        buttonText="Add a File"
        onPress={() => appendFile({})}
      />

      {files.map((field, i) => (
        <React.Fragment key={`file-${i + 1}`}>
          <View style={desktopStyles.sideBySide}>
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
                  <View style={desktopStyles.sideBySide}>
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
