import { getErrors } from "@/helpers/axiosHelper";
import { useAuth } from "@/helpers/context/AuthProvider";
import { isLargerThanTablet, isMobile } from "@/helpers/demisionHelper";
import { valueIsRequiredMessage } from "@/helpers/valueJSONHelper";
import { FileModel } from "@/models/FileModel";
import { FootOptionModel } from "@/models/FootOptionModel";
import { ManufacturerModel } from "@/models/ManufactureModel";
import { ModelModel } from "@/models/ModelModel";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";
import { ShoeModel } from "@/models/ShoeModel";
import { getActiveFootOptionsAsync } from "@/services/FootOptionService";
import { getActiveManufacturersAsync } from "@/services/ManufacturerService";
import { getActiveModelsAsync } from "@/services/ModelService";
import {
  createShoeCollectionAsync,
  updateShoeCollectionAsync,
} from "@/services/ShoeCollectionService";
import { currentStyles, desktopStyles, mobileStyles } from "@/styles/styles";
import { Checkbox } from "expo-checkbox";
import * as ImagePicker from "expo-image-picker";
import React, { useCallback, useEffect, useState } from "react";
import {
  Control,
  Controller,
  FieldArrayMethodProps,
  FieldErrors,
  useFieldArray,
  useForm,
  UseFormWatch,
} from "react-hook-form";
import { Platform, ScrollView, useWindowDimensions, View } from "react-native";
import values from "../../app.json";
import Button from "../Button";
import ErrorMessage from "../ErrorMessage";
import Modal from "../Modal";
import RequiredStar from "../RequiredStar";
import ThemedDropdown from "../ThemedDropdown";
import ThemedNumberInput from "../ThemedNumberInput";
import ThemedTextInput from "../ThemedTextInput";
import MinusButton from "../buttons/MinusButton";
import PlusButton from "../buttons/PlusButton";
import ManufacterInfo from "../pages/ManufacterInfo";
import ModelInfo from "../pages/ModelInfo";
import { ThemedText } from "../themed-text";

interface ShoeInfoProps {
  shoe?: ShoeCollectionModel;
  setShoe?: React.Dispatch<
    React.SetStateAction<ShoeCollectionModel | undefined>
  >;
}

const ShoeInfo = ({ shoe, setShoe }: ShoeInfoProps) => {
  const {
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors: formErrors },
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

  const getActiveFootOptions = useCallback(async () => {
    clearErrors();

    try {
      let result = await getActiveFootOptionsAsync();

      if (result.viewModels) {
        setFootOptionsDropDown(result.viewModels);
      }
    } catch (error: any) {
      setErrors(getErrors(error));
    }
  }, [clearErrors, setErrors]);

  async function addShoe() {
    if (shoesFields.length < values.shoe.maxLength) {
      appendShoe({
        isActive: true,
        shoeId: values.defaultValues.number,
        shoeCollectionId: values.defaultValues.number,
      });
    }

    if (footOptionsDropDown.length === values.defaultValues.number) {
      getActiveFootOptions();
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

      let response: ShoeCollectionModel;

      if (shoe) {
        response = await updateShoeCollectionAsync(
          formData,
          Number(data.shoeCollectionId),
          true,
        );
      } else {
        response = await createShoeCollectionAsync(formData, true);
      }

      if (response.message) {
        setOkMessage(response.message);

        if (shoe) {
          if (setShoe) {
            setShoe(response);
            fillData();
            if (response.message) {
              setOkMessage(response.message);
            }
          }
        } else {
          navigation.navigate("shoes/index");
        }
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

  const handelManufacterDropDownChange = async (item: ManufacturerModel) => {
    clearErrors();
    setModelDropDown([]);

    let response;
    let manufacturerId = Number(item.manufacturerId);

    try {
      response = await getActiveModelsAsync({
        manufacturerId: manufacturerId,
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
  };

  const fillData = useCallback(() => {
    setValue("isActive", shoe ? shoe.isActive : true);
    setValue("dateCreated", shoe ? shoe.dateCreated : undefined);
    setValue("userId", user?.userId);
    setValue(
      "shoeCollectionId",
      shoe ? shoe.shoeCollectionId : values.defaultValues.number,
    );

    if (shoe) {
      setValue("nickName", shoe.nickName);
      if (shoe.manufacturerId) {
        setValue("manufacturerId", shoe.manufacturerId, {
          shouldValidate: true,
          shouldDirty: true,
        });
      }

      if (shoe.modelId) {
        setValue("modelId", shoe.modelId, {
          shouldValidate: true,
          shouldDirty: true,
        });
      }

      if (
        shoe.shoes.length > values.defaultValues.number &&
        shoesFields.length !== shoe.shoes.length
      ) {
        shoe.shoes.forEach((item: ShoeModel) => {
          appendShoe({
            shoeId: item.shoeId,
            nickName: item.nickName,
            size: item.size,
            footOptionId: item.footOptionId,
            isActive: item.isActive,
            shoeCollectionId: item.shoeCollectionId,
          });
        });
      }

      if (shoe.files && shoe.files.length !== files.length) {
        shoe.files.forEach(async (item: FileModel) => {
          appendFile({
            fileId: item.fileId,
            isActive: item.isActive,
            isPrimaryPhoto: item.isPrimaryPhoto,
            shoeCollectionId: item.shoeCollectionId,
          });
        });
      }
    }
  }, [
    appendFile,
    appendShoe,
    files.length,
    setValue,
    shoe,
    shoesFields.length,
    user?.userId,
  ]);

  useEffect(() => {
    async function getManufacturersDropdown() {
      try {
        const response = await getActiveManufacturersAsync();

        if (response.viewModels) {
          setManufacterDropDown(response.viewModels);
        }

        if (shoe) {
          let response;
          let manufacturerId = Number(shoe.manufacturerId);

          try {
            response = await getActiveModelsAsync({
              manufacturerId: manufacturerId,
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
      } catch (error: any) {
        if (error.statusCode === values.httpErrors.notFound) {
          setNoManufactersFoundMessage(error.message);
        } else {
          setErrors(getErrors(error));
        }
      }

      if (shoe) {
        getActiveFootOptions();
      }
    }

    clearErrors();
    getManufacturersDropdown();
    fillData();
  }, [
    setErrors,
    clearErrors,
    setValue,
    user,
    shoe,
    appendShoe,
    shoesFields,
    files,
    fillData,
    getActiveFootOptions,
  ]);

  return (
    <>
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
          manufacterId={watch("manufacturerId")}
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
          {formErrors.nickName && (
            <ErrorMessage message={formErrors.nickName.message} />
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
                name="manufacturerId"
                render={({ field: { onChange, value } }) => (
                  <ThemedDropdown
                    data={manufacterDropDown}
                    value={value}
                    onChange={(item: ManufacturerModel) => {
                      onChange(item.manufacturerId);
                      handelManufacterDropDownChange(item);
                    }}
                    labelField={values.manufacterer.fields.manufacturerName}
                    valueField={values.manufacterer.fields.manufacturerId}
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
          {formErrors.manufacturerId && (
            <ErrorMessage message={formErrors.manufacturerId.message} />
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
                  formErrors={formErrors}
                  shoe={shoe}
                />
              </ScrollView>
            </View>
          )}
        </View>

        {/* 2nd child container */}
        <View style={[styles.centeredDivs, styles.centeredDivsMarginTop]}>
          {watch("manufacturerId") && (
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
              {formErrors.modelId && (
                <ErrorMessage message={formErrors.modelId.message} />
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
                {formErrors.shoes?.[i]?.size && (
                  <ErrorMessage message={formErrors.shoes?.[i].size.message} />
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
                {formErrors.shoes?.[i]?.footOptionId && (
                  <ErrorMessage
                    message={formErrors.shoes?.[i].footOptionId.message}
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
              formErrors={formErrors}
              pickImage={pickImage}
              shoe={shoe}
            />
          )}

          {shoesFields.length > values.defaultValues.number && (
            <Button
              buttonText={shoe ? "Update" : values.defaultValues.buttonText}
              onPress={handleSubmit(onSubmit)}
              buttonStyles={{ marginTop: 80 }}
            />
          )}
        </View>
      </View>
    </>
  );
};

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
  readonly formErrors: FieldErrors<ShoeCollectionModel>;
  readonly shoe?: ShoeCollectionModel;
}

function FileComponent({
  appendFile,
  files,
  removeFileModel,
  control,
  watch,
  pickImage,
  width,
  formErrors,
  shoe,
}: FileComponentProps) {
  const styles = currentStyles(width);

  return (
    <>
      <Button
        buttonStyles={[styles.marginBottom, { marginTop: 50 }]}
        buttonText={values.file.addText}
        onPress={() =>
          appendFile({
            shoeCollectionId: shoe?.shoeCollectionId,
          })
        }
      />

      {files.map((field, i) => (
        <React.Fragment key={`${values.file.fields.file}${i + 1}`}>
          {formErrors.files?.[i]?.file && (
            <ErrorMessage message={formErrors.files[i]?.file.message} />
          )}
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
              required: !shoe
                ? valueIsRequiredMessage(values.file.fields.file, i)
                : undefined,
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

export default ShoeInfo;
