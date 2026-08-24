import { getErrors } from "@/helpers/axiosHelper";
import { useAuth } from "@/helpers/context/AuthProvider";
import { isLargerThanTablet, isMobile } from "@/helpers/demisionHelper";
import { valueIsRequiredMessage } from "@/helpers/valueJSONHelper";
import { FileModel } from "@/models/FileModel";
import { FootOptionModel } from "@/models/FootOptionModel";
import { ManufacturerModel } from "@/models/ManufactureModel";
import { ModelModel } from "@/models/ModelModel";
import { PurchaseModel } from "@/models/PurchaseModel";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";
import { ShoeModel } from "@/models/ShoeModel";
import { RootStackParamList } from "@/models/TopTabParamList ";
import { getActiveFootOptionsAsync } from "@/services/FootOptionService";
import { getActiveManufacturersAsync } from "@/services/ManufacturerService";
import { getActiveModelsAsync } from "@/services/ModelService";
import {
  createShoeCollectionAsync,
  updateShoeCollectionAsync,
} from "@/services/ShoeCollectionService";
import {
  createPurchaseAsync,
  getAllPurchasesAsync,
} from "@/services/purchaseService";
import { currentStyles, desktopStyles, mobileStyles } from "@/styles/styles";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Checkbox } from "expo-checkbox";
import * as ImagePicker from "expo-image-picker";
import React, { useCallback, useEffect, useState } from "react";
import {
  Control,
  Controller,
  FieldArrayMethodProps,
  FieldArrayWithId,
  FieldErrors,
  useFieldArray,
  UseFieldArrayRemove,
  useForm,
  UseFormWatch,
} from "react-hook-form";
import { Platform, useWindowDimensions, View } from "react-native";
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
import AuthenticatedImageCarousel from "../images/AuthenticatedImageCarousel";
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
  //#region Essential variables
  const { width } = useWindowDimensions();
  const { setErrors, clearErrors, setOkMessage, user } = useAuth();
  const styles = currentStyles(width);
  const shoeCollection = shoe;
  const setShoeCollection = setShoe;
  const shoeCollectionId = shoeCollection?.shoeCollectionId;
  const shoeCollectionIsEditable = shoeCollection?.isEditable;
  const manufacturerId = shoeCollection?.manufacturerId;
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  //#endregion

  //#region UseForm
  //#region Controls
  const {
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors: formErrors },
  } = useForm<ShoeCollectionModel>();

  const {
    control: purchaseControl,
    setValue: purchaseSetValue,
    handleSubmit: purchaseHandleSubmit,
    formState: { errors },
  } = useForm<PurchaseModel>();
  //#endregion

  //#region  Fields Arrays
  const {
    fields: shoesFields,
    append: appendShoe,
    remove: removeShoe,
    replace: replaceShoes,
  } = useFieldArray({
    control: control,
    name: "shoes",
  });

  const {
    fields: purchaseShoeFields,
    append: appendPurchaseShoe,
    remove: removePurchaseShoe,
  } = useFieldArray({
    control: purchaseControl,
    name: "purchaseShoes",
    rules: {
      required: "At least one shoe is required for purchase",
      minLength: {
        value: 1,
        message: "At least one shoe is required for purchase",
      },
    },
  });

  const {
    fields: files,
    append: appendFile,
    remove: removeFile,
    replace: replaceFiles,
  } = useFieldArray({ control: control, name: "files" });
  //#endregion

  //#region Submits Functions
  const onSubmit = async (data: ShoeCollectionModel) => {
    try {
      clearErrors();

      const formData = new FormData();

      formData.fillShoeCollection(data);

      let response: ShoeCollectionModel;

      if (shoeCollection) {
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

        if (shoeCollection) {
          if (setShoeCollection) {
            setShoeCollection(response);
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
  };

  const onPurchaseSubmit = async (data: PurchaseModel) => {
    clearErrors();

    try {
      const response = await createPurchaseAsync(data);

      navigation.navigate("purchases/details", { id: response.purchaseId });
    } catch (error: any) {
      setErrors(getErrors(error));
    }
  };
  //#endregion
  //#endregion

  //#region useState variables
  const [showManufacterModal, setShowManufacterModal] = useState(false);
  const [showModelModal, setShowModelModal] = useState(false);
  const [isEditable, setIsEditable] = useState(false);
  const [preparingToBuy, setPreparingToBuy] = useState(false);
  const [manufacterDropDown, setManufacterDropDown] = useState<
    ManufacturerModel[]
  >([]);
  const [footOptionsDropDown, setFootOptionsDropDown] = useState<
    FootOptionModel[]
  >([]);
  const [modelDropDown, setModelDropDown] = useState<ModelModel[]>([]);
  const [purchases, setPurchases] = useState<PurchaseModel[]>([]);
  const [noManufactersFoundMessage, setNoManufactersFoundMessage] = useState(
    values.defaultValues.string,
  );
  const [noModelsFoundMessage, setNoModelsFoundMessage] = useState(
    values.defaultValues.string,
  );
  //#endregion

  //#region useCallback functions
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

  const fillData = useCallback(() => {
    setValue("isActive", shoeCollection ? shoeCollection.isActive : true);
    setValue(
      "dateCreated",
      shoeCollection ? shoeCollection.dateCreated : undefined,
    );
    setValue("userId", user?.userId);
    setValue(
      "shoeCollectionId",
      shoeCollection
        ? shoeCollection.shoeCollectionId
        : values.defaultValues.number,
    );

    if (shoeCollection) {
      setValue("nickName", shoeCollection.nickName);
      if (shoeCollection.manufacturerId) {
        setValue("manufacturerId", shoeCollection.manufacturerId, {
          shouldValidate: true,
          shouldDirty: true,
        });
      }

      if (shoeCollection.modelId) {
        setValue("modelId", shoeCollection.modelId, {
          shouldValidate: true,
          shouldDirty: true,
        });
      }

      replaceShoes(
        shoeCollection.shoes.map((item: ShoeModel) => ({
          shoeId: item.shoeId,
          nickName: item.nickName,
          size: item.size,
          footOptionId: item.footOptionId,
          isActive: item.isActive,
          shoeCollectionId: item.shoeCollectionId,
        })),
      );

      replaceFiles(
        (shoeCollection.files ?? []).map((item: FileModel) => ({
          fileId: item.fileId,
          isActive: item.isActive,
          isPrimaryPhoto: item.isPrimaryPhoto,
          shoeCollectionId: item.shoeCollectionId,
        })),
      );
    }
  }, [replaceFiles, replaceShoes, setValue, shoeCollection, user?.userId]);
  //#endregion

  //#region variables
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
  //#endregion

  //#region Button Clicks
  const isEditableOnClick = () => {
    if (isEditable) {
      setIsEditable(false);
    } else {
      setIsEditable(true);

      setPreparingToBuy(false);
    }
  };

  const addShoe = () => {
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
  };

  const addShoeToPurchase = (shoeId: number) => {
    appendPurchaseShoe({
      purchaseShoeId: 0,
      nickName: "",
      selected: true,
      purchaseId: 0,
      isActive: true,
      shoeId: shoeId,
    });
  };

  const prepareToBuyShoes = () => {
    setPreparingToBuy(true);

    purchaseSetValue("purchaseId", 0);
    purchaseSetValue("buyerId", user?.userId);
    purchaseSetValue("sellerId", shoeCollection?.userId);
    purchaseSetValue("isActive", true);
  };

  const removeShoeFromPurchase = (shoeId: number) => {
    const purchaseShoeIndex = purchaseShoeFields.findIndex(
      (purchaseShoe) => Number(purchaseShoe.shoeId) === shoeId,
    );

    if (purchaseShoeIndex !== -1) {
      removePurchaseShoe(purchaseShoeIndex);
    }
  };

  const removeFileModel = (index: number) => {
    setValue(`files.${index}.file` as const, undefined);
    setValue(`files.${index}.isActive` as const, undefined);

    removeFile(index);
  };
  //#endregion

  //#region Dropdown change event function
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
  //#endregion

  //#region useEffect
  useEffect(() => {
    fillData();
  }, [fillData]);

  useEffect(() => {
    if (!shoeCollectionId) {
      return;
    }

    const loadPurchases = async () => {
      try {
        const response = await getAllPurchasesAsync({
          shoeCollectionId,
          isActive: true,
        });

        setPurchases(response.viewModels ?? []);
      } catch (error: any) {
        setErrors(getErrors(error));
      }
    };

    if (shoeCollectionIsEditable && !isEditable) {
      loadPurchases();
    }
  }, [setErrors, shoeCollectionId, shoeCollectionIsEditable, isEditable]);

  useEffect(() => {
    const getModelsDropdown = async (manufacturerId: number) => {
      try {
        const response = await getActiveModelsAsync({
          manufacturerId,
        });

        setModelDropDown(response.viewModels ?? []);

        setNoModelsFoundMessage(values.defaultValues.string);
      } catch (error: any) {
        if (error.statusCode === values.httpErrors.notFound) {
          setNoModelsFoundMessage(error.message);
        } else {
          setErrors(getErrors(error));
        }
      }
    };

    if (!manufacturerId) {
      setIsEditable(true);
      return;
    }

    if (!isEditable) {
      return;
    }

    getModelsDropdown(manufacturerId);
  }, [isEditable, manufacturerId, setErrors]);

  useEffect(() => {
    if (!isEditable) {
      return;
    }

    const getManufacturersDropdown = async () => {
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
    };

    getActiveFootOptions();
    getManufacturersDropdown();
  }, [isEditable, getActiveFootOptions, setErrors]);
  //#endregion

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
          {shoeCollection && (
            <View
              style={[
                styles.sideBySide,
                { alignItems: "center", flexDirection: "column" },
              ]}
            >
              {!isEditable && (
                <AuthenticatedImageCarousel
                  files={shoeCollection.files ?? []}
                />
              )}
              {shoeCollection.isEditable && (
                <Button
                  buttonText={isEditable ? "Details" : "Edit"}
                  onPress={isEditableOnClick}
                  viewStyles={{ flex: 0, marginTop: 50, width: width * 0.8 }}
                />
              )}
            </View>
          )}
          <View
            style={{
              alignItems: "flex-start",
              flexDirection: "row",
              width: "100%",
            }}
          >
            <View style={{ flex: 1 }}>
              <ThemedText style={mobileStyles.text}>
                {values.shoeCollection.fields.nickName}
              </ThemedText>
              {isEditable ? (
                <>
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
                </>
              ) : (
                <ThemedText style={mobileStyles.text}>
                  {shoe?.nickName}
                </ThemedText>
              )}
            </View>
            {purchases.length > 0 &&
              shoeCollection?.isEditable &&
              !isEditable && (
                <View
                  style={{
                    alignItems: "flex-end",
                    flex: 1,
                  }}
                >
                  <ThemedText style={{ textAlign: "right" }}>
                    Purchases:
                  </ThemedText>
                  <View style={{ alignItems: "flex-end" }}>
                    {purchases.map((purchase) => (
                      <View
                        key={purchase.purchaseId}
                        style={{ alignItems: "flex-end", marginBottom: 12 }}
                      >
                        <ThemedText style={{ textAlign: "right" }}>
                          {`Nickname: ${purchase.nickName ?? ""}`}
                        </ThemedText>
                        <ThemedText style={{ textAlign: "right" }}>
                          {`Created: ${
                            purchase.dateCreated
                              ? new Date(
                                  purchase.dateCreated,
                                ).toLocaleDateString()
                              : ""
                          }`}
                        </ThemedText>
                        <ThemedText style={{ textAlign: "right" }}>
                          {`Buyer: ${purchase.buyerDisplayName ?? ""}`}
                        </ThemedText>
                        <ThemedText
                          onPress={() =>
                            navigation.navigate("purchases/details", {
                              id: purchase.purchaseId,
                            })
                          }
                          style={{ textAlign: "right" }}
                        >
                          Click here for the details.
                        </ThemedText>
                      </View>
                    ))}
                  </View>
                </View>
              )}
          </View>

          <ThemedText style={mobileStyles.text}>
            {values.shoeCollection.fields.manufacturer}
            {isEditable && <RequiredStar />}
          </ThemedText>
          {isEditable ? (
            <>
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
            </>
          ) : (
            <ThemedText style={mobileStyles.text}>
              {shoe?.manufacturerName}
            </ThemedText>
          )}

          {!isEditable && (
            <>
              <ThemedText style={mobileStyles.text}>
                {values.shoeCollection.fields.model}
              </ThemedText>
              <ThemedText style={mobileStyles.text}>
                {shoe?.modelName}
              </ThemedText>
            </>
          )}

          {!isEditable && (
            <>
              {preparingToBuy && errors.purchaseShoes?.root && (
                <ErrorMessage
                  styles={{ paddingBottom: 0, paddingTop: 20 }}
                  message={errors.purchaseShoes.root.message}
                />
              )}
              <ShoeComponent
                shoesFields={shoesFields}
                width={width}
                control={control}
                purchaseShoeFields={purchaseShoeFields}
                isEditable={isEditable}
                preparingToBuy={preparingToBuy}
                removeShoe={removeShoe}
                formErrors={formErrors}
                footOptionsDropDown={footOptionsDropDown}
                shoe={shoeCollection}
                addShoeToPurchase={addShoeToPurchase}
                removeShoeFromPurchase={removeShoeFromPurchase}
              />
            </>
          )}

          {!isMobile(width) &&
            (shoeCollection?.isEditable || (!shoeCollection && isEditable)) && (
              <FileComponent
                appendFile={appendFile}
                files={files}
                removeFileModel={removeFileModel}
                control={control}
                width={width}
                watch={watch}
                formErrors={formErrors}
                pickImage={pickImage}
                shoe={shoeCollection}
                isEditable={isEditable}
              />
            )}

          {!isEditable &&
            !preparingToBuy &&
            shoeCollection &&
            !shoeCollection.isEditable &&
            (shoeCollection.purchaseId ? (
              <ThemedText
                onPress={() =>
                  navigation.navigate("purchases/details", {
                    id: shoeCollection.purchaseId,
                  })
                }
              >
                Click here to view purchase details
              </ThemedText>
            ) : (
              <Button onPress={prepareToBuyShoes} buttonText="Buy Shoe(s)" />
            ))}

          {!isEditable &&
            preparingToBuy &&
            shoeCollection &&
            !shoeCollection.isEditable && (
              <View style={styles.sideBySide}>
                <Button
                  buttonStyles={[styles.sideBySideChild, { width: 100 }]}
                  onPress={purchaseHandleSubmit(onPurchaseSubmit)}
                  buttonText="Confirm"
                />
                <Button
                  onPress={() => {
                    setPreparingToBuy(false);
                  }}
                  buttonStyles={[styles.sideBySideChild, { width: 100 }]}
                  buttonText="Cancel"
                  backgroundColor="red"
                />
              </View>
            )}
        </View>

        {/* 2nd child container */}
        {isEditable && (
          <View style={[styles.centeredDivs, styles.centeredDivsMarginTop]}>
            {isEditable && watch("manufacturerId") && (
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
            {isEditable && (
              <>
                {preparingToBuy && errors.purchaseShoes?.root && (
                  <ErrorMessage
                    styles={{ paddingBottom: 0, paddingTop: 20 }}
                    message={errors.purchaseShoes.root.message}
                  />
                )}
                <ShoeComponent
                  shoesFields={shoesFields}
                  width={width}
                  control={control}
                  purchaseShoeFields={purchaseShoeFields}
                  isEditable={isEditable}
                  preparingToBuy={preparingToBuy}
                  removeShoe={removeShoe}
                  formErrors={formErrors}
                  footOptionsDropDown={footOptionsDropDown}
                  shoe={shoeCollection}
                  addShoeToPurchase={addShoeToPurchase}
                  removeShoeFromPurchase={removeShoeFromPurchase}
                />
              </>
            )}

            {isMobile(width) &&
              (shoeCollection?.isEditable ||
                (!shoeCollection && isEditable)) && (
                <FileComponent
                  appendFile={appendFile}
                  files={files}
                  removeFileModel={removeFileModel}
                  control={control}
                  width={width}
                  watch={watch}
                  formErrors={formErrors}
                  pickImage={pickImage}
                  shoe={shoeCollection}
                  isEditable={isEditable}
                />
              )}

            {isEditable && shoesFields.length > values.defaultValues.number && (
              <Button
                buttonText={shoe ? "Update" : values.defaultValues.buttonText}
                onPress={handleSubmit(onSubmit)}
                buttonStyles={{ marginTop: 80 }}
              />
            )}
          </View>
        )}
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
  readonly isEditable: boolean;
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
  isEditable,
}: FileComponentProps) {
  const styles = currentStyles(width);

  return (
    <View>
      {isEditable && (
        <Button
          buttonStyles={[styles.marginBottom, { marginTop: 50 }]}
          buttonText={values.file.addText}
          onPress={() =>
            appendFile({
              shoeCollectionId: shoe?.shoeCollectionId,
            })
          }
        />
      )}

      {files.map((field, i) => (
        <React.Fragment key={`${values.file.fields.file}${i + 1}`}>
          {formErrors.files?.[i]?.file && (
            <ErrorMessage message={formErrors.files[i]?.file.message} />
          )}
          <View
            style={[
              desktopStyles.sideBySide,
              !isMobile(width) ? { marginTop: 50 } : undefined,
            ]}
          >
            {isEditable && <MinusButton onPress={() => removeFileModel(i)} />}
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
            {isEditable && !isMobile(width) && (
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
                    <Checkbox
                      value={value}
                      onValueChange={onChange}
                      disabled={!isEditable}
                    />
                  </View>
                )}
              />
            )}
          />
          {isEditable && isMobile(width) && (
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
    </View>
  );
}

interface ShoeComponentProps {
  width: number;
  readonly control: Control<ShoeCollectionModel, any, ShoeCollectionModel>;
  readonly purchaseShoeFields: FieldArrayWithId<
    PurchaseModel,
    "purchaseShoes",
    "id"
  >[];
  readonly shoe?: ShoeCollectionModel;
  readonly isEditable: boolean;
  readonly preparingToBuy: boolean;
  readonly formErrors: FieldErrors<ShoeCollectionModel>;
  readonly removeShoe: UseFieldArrayRemove;
  readonly shoesFields: FieldArrayWithId<ShoeCollectionModel, "shoes", "id">[];
  readonly footOptionsDropDown: FootOptionModel[];
  readonly addShoeToPurchase: (shoeId: number) => void;
  readonly removeShoeFromPurchase: (shoeId: number) => void;
}

function ShoeComponent({
  width,
  control,
  purchaseShoeFields,
  preparingToBuy,
  formErrors,
  removeShoe,
  shoesFields,
  footOptionsDropDown,
  isEditable,
  shoe,
  addShoeToPurchase,
  removeShoeFromPurchase,
}: ShoeComponentProps) {
  const styles = currentStyles(width);

  return shoesFields.map((field, i) => (
    <React.Fragment key={field.id}>
      <View style={styles.sideBySide}>
        {preparingToBuy && (
          <Checkbox
            value={purchaseShoeFields.some(
              (purchaseShoe) =>
                Number(purchaseShoe.shoeId) === Number(field.shoeId),
            )}
            onValueChange={(selected: boolean) => {
              if (selected) {
                addShoeToPurchase(Number(field.shoeId));
              } else {
                removeShoeFromPurchase(Number(field.shoeId));
              }
            }}
          />
        )}
        <ThemedText
          style={[mobileStyles.h1, { marginRight: 8 }]}
        >{`${values.shoeCollection.fields.shoe} ${i + 1}`}</ThemedText>
        {isEditable && <MinusButton onPress={() => removeShoe(i)} />}
      </View>
      <View style={styles.sideBySide}>
        <ThemedText style={[mobileStyles.text, styles.sideBySideChildText]}>
          {values.shoe.fields.nickName}
        </ThemedText>
        {isEditable ? (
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
        ) : (
          <>
            <ThemedText>NickName</ThemedText>
            <ThemedText>{shoe?.shoes[i].nickName}</ThemedText>
          </>
        )}
        <ThemedText style={[mobileStyles.text, styles.sideBySideChildText]}>
          {values.shoe.fields.size}
          {isEditable && <RequiredStar />}
        </ThemedText>
        {isEditable ? (
          <>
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
          </>
        ) : (
          <ThemedText>{shoe?.shoes[i].size}</ThemedText>
        )}
        <ThemedText style={[mobileStyles.text, styles.sideBySideChildText]}>
          {values.shoe.fields.footOption}
          {isEditable && <RequiredStar />}
        </ThemedText>
        {isEditable ? (
          <>
            <Controller
              control={control}
              defaultValue={undefined}
              name={`shoes.${i}.footOptionId` as const}
              rules={{
                required: valueIsRequiredMessage(values.shoe.fields.footOption),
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
          </>
        ) : (
          <ThemedText>{shoe?.shoes[i].foodOptionName}</ThemedText>
        )}
      </View>
    </React.Fragment>
  ));
}

export default ShoeInfo;
