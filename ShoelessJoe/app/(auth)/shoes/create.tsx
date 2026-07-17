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
import { createShoeCollectionAsync } from "@/services/ShoeCollectionService";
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
import { Platform, ScrollView, useWindowDimensions, View } from "react-native";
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

export default function CreateScreen({
  navigation,
}: Readonly<CreateShoesProps>) {
  const {
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<ShoeCollectionModel>();

  const { width, height } = useWindowDimensions();
  const { setErrors, clearErrors, setOkMessage, user } = useAuth();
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
    values.defaultValues.string,
  );
  const [noModelsFoundMessage, setNoModelsFoundMessage] = useState(
    values.defaultValues.string,
  );

  const styles = currentStyles(width);

  const {
    fields: shoesFields,
    append: appendShoe,
    remove: removeShoe,
  } = useFieldArray({
    control: control,
    name: "shoes",
  });

  const {
    fields: files,
    append: appendFile,
    remove: removeFile,
  } = useFieldArray({ control: control, name: "files" });

  async function addShoe() {
    if (shoesFields.length < 2) {
      appendShoe({
        isActive: true,
        shoeId: values.defaultValues.number,
        shoeCollectionId: values.defaultValues.number,
      });
    }

    if (footOptionsDropDown.length === 0) {
      clearErrors();

      try {
        let result = await getActiveFootOptionsAsync();

        if (result.viewModels) {
          setFootOptionsDropDown(result.viewModels);
        }
      } catch (error: any) {
        setErrors(getErrors(error));
      }
    }
  }

  function removeFileModel(index: number) {
    setValue(`files.${index}.file` as const, undefined);
    setValue(`files.${index}.isActive` as const, undefined);

    removeFile(index);
  }

  async function onSubmit(data: ShoeCollectionModel) {
    try {
      clearErrors();

      const formData = new FormData();

      formData.fillShoeCollection(data);

      const response = await createShoeCollectionAsync(formData, true);

      if (response.message) {
        setOkMessage(response.message);
        navigation.navigate("shoes/index");
      }
    } catch (error: any) {
      setErrors(getErrors(error));
    }
  }

  const options: ImagePicker.ImagePickerOptions = {
    mediaTypes: ["images"],
    allowsEditing: true,
    quality: values.image.options.quality,
    aspect: [values.image.options.aspect[0], values.image.options.aspect[1]],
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

        setErrors([values.image.errors.permission]);
      }

      result = await ImagePicker.launchCameraAsync(options);
    }

    if (!result.canceled) {
      if (Platform.OS === "web") {
        setValue(`files.${index}.file`, result.assets[0].file);
      } else {
        setValue(`files.${index}.file`, {
          uri: result.assets[0].uri,
          name: result.assets[0].fileName,
          type: result.assets[0].mimeType,
        } as any);
      }

      setValue(`files.${index}.isActive`, true);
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
      if (response.viewModels) {
        setModelDropDown(response.viewModels);
      }
      setNoModelsFoundMessage(values.defaultValues.string);
    } catch (error: any) {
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

        if (response.viewModels) {
          setManufacterDropDown(response.viewModels);
        }
      } catch (error: any) {
        if (error.statusCode === values.httpErrors.notFound) {
          setNoManufactersFoundMessage(error.message);
        } else {
          setErrors(getErrors(error));
        }
      }
    }

    function fillData() {
      setValue("isActive", true);
      setValue("dateCreated", undefined);
      setValue("userId", user?.userId);
      setValue("shoeCollectionId", values.defaultValues.number);
    }

    clearErrors();
    getManufacturersDropdown();
    fillData();
  }, [setErrors, clearErrors, setValue, user]);

  return (
    <BasePage header={values.shoe.pages.create}>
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
            defaultValue={values.defaultValues.string}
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
            {noManufactersFoundMessage === values.defaultValues.string ? (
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
              buttonText={values.manufacterer.addText}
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
                {noModelsFoundMessage === values.defaultValues.string ? (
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
                        labelField={values.model.fields.name}
                        valueField={values.model.fields.modelId}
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
                  buttonText={values.model.addText}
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
              {watch("modelId") &&
                shoesFields.length < values.shoe.maxLength && (
                  <PlusButton onPress={addShoe} />
                )}
            </React.Fragment>
          )}
          {shoesFields.map((field, i) => (
            <React.Fragment
              key={`${values.shoeCollection.fields.shoe}${i + 1}`}
            >
              <View style={styles.sideBySide}>
                <ThemedText
                  style={[mobileStyles.h1, { marginRight: 8 }]}
                >{`${values.shoeCollection.fields.shoe} ${i + 1}`}</ThemedText>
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
                  name={`shoes.${i}.nickName` as const}
                  defaultValue={values.defaultValues.string}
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
                  defaultValue={values.defaultValues.number}
                  name={`shoes.${i}.size` as const}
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
                {errors.shoes?.[i]?.size && (
                  <ErrorMessage message={errors.shoes?.[i].size.message} />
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
                  name={`shoes.${i}.footOptionId` as const}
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
                        valueField={values.footOption.fields.footOptionId}
                        labelField={values.footOption.fields.name}
                        placeholder={values.footOption.dropDownPlaceholderValue}
                      />
                      <RequiredStar styles={styles.showOnlyOnPhones} />
                    </>
                  )}
                />
                {errors.shoes?.[i]?.footOptionId && (
                  <ErrorMessage
                    message={errors.shoes?.[i].footOptionId.message}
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

          {shoesFields.length > values.defaultValues.number && (
            <Button
              buttonText={values.defaultValues.buttonText}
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
        buttonText={values.file.addText}
        onPress={() => appendFile({})}
      />

      {files.map((field, i) => (
        <React.Fragment key={`${values.file.fields.file}${i + 1}`}>
          <View style={desktopStyles.sideBySide}>
            <MinusButton onPress={() => removeFileModel(i)} />
            <ThemedText
              style={[
                mobileStyles.h1,
                isMobile(width) ? { marginLeft: 8 } : { width: 180 },
              ]}
            >
              {watch(`files.${i}.file` as const)
                ? `${values.file.buttons.chosen}`
                : `${values.file.fields.file} ${i + 1}`}
            </ThemedText>
            {!isMobile(width) && (
              <Button
                buttonText={
                  watch(`files.${i}.file` as const)
                    ? `${values.file.buttons.change}`
                    : `${values.file.buttons.pick}`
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
                watch(`files.${i}.file` as const)
                  ? `${values.file.buttons.change}`
                  : `${values.file.buttons.pick}`
              }
              onPress={() => pickImage(i)}
            />
          )}
        </React.Fragment>
      ))}
    </>
  );
}
