import Button from "@/components/Button";
import AuthenticatedImageCarousel from "@/components/images/AuthenticatedImageCarousel";
import BasePage from "@/components/pages/BasePage";
import { ThemedText } from "@/components/themed-text";
import ThemedTextInput from "@/components/ThemedTextInput";
import { getErrors } from "@/helpers/axiosHelper";
import { useAuth } from "@/helpers/context/AuthProvider";
import {
  isLargerThanMobile,
  isLargerThanTablet,
} from "@/helpers/demisionHelper";
import { isNativeFile } from "@/models/IFormFile";
import { PurchaseMessage } from "@/models/PurchaseMessage";
import { PurchaseModel } from "@/models/PurchaseModel";
import { PurchaseDetailsScreenProps } from "@/models/TopTabParamList ";
import {
  createPurchaseMessageAsync,
  deletePurchaseMessage,
  getAllPurchaseMessages,
  updatePurchaseMessage,
} from "@/services/purchaseMessageService";
import { getSingleAsync } from "@/services/purchaseService";
import { updateInPurchase } from "@/services/purchaseShoeService";
import { currentStyles } from "@/styles/styles";
import { Checkbox } from "expo-checkbox";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import {
  Controller,
  FieldArrayWithId,
  useFieldArray,
  UseFieldArrayRemove,
  useForm,
} from "react-hook-form";
import {
  ColorSchemeName,
  Platform,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";
import values from "../../../app.json";

const PurchaseDetailsScreen = ({
  route,
  navigation,
}: Readonly<PurchaseDetailsScreenProps>) => {
  //#region Essential variables
  const { id } = route.params;
  const { width } = useWindowDimensions();
  const { setErrors, clearErrors, user } = useAuth();
  const styles = currentStyles(width);
  const colorScheme = useColorScheme();
  const dividerColor = colorScheme === "dark" ? "#40515D" : "#E2DDD4";
  //#endregion

  //#region useState variables
  const [purchase, setPurchase] = useState<PurchaseModel>({});
  const [purchaseMessages, setPurchaseMessages] = useState<PurchaseMessage[]>(
    [],
  );
  const [isEditable, setIsEditable] = useState(false);
  const [isUpdatingInPurchase, setIsUpdatingInPurchase] = useState(false);
  const [isSubmittingMessage, setIsSubmittingMessage] = useState(false);
  const [editingMessageId, setEditingMessageId] = useState<number>();
  const [editingMessageText, setEditingMessageText] = useState("");
  const [originalMessageText, setOriginalMessageText] = useState("");
  const [isUpdatingMessage, setIsUpdatingMessage] = useState(false);
  //#endregion

  const {
    control: messageControl,
    handleSubmit: handleMessageSubmit,
    getValues: getMessageValues,
    reset: resetMessage,
  } = useForm<PurchaseMessage>();

  const {
    fields: messageFiles,
    append: appendMessageFile,
    remove: removeMessageFile,
  } = useFieldArray({ control: messageControl, name: "files" });

  //#region Button Clicks
  const isEditableOnClick = () => {
    if (isEditable) {
      setIsEditable(false);
    } else {
      setIsEditable(true);
    }
  };
  //#endregion

  //#region Message Clicks
  const pickMessageFile = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: values.image.options.quality,
    });

    if (result.canceled) {
      return;
    }

    const selectedFile = result.assets[0];
    const file =
      Platform.OS === "web"
        ? selectedFile.file
        : ({
            uri: selectedFile.uri,
            name: selectedFile.fileName ?? `message-file-${Date.now()}`,
            type: selectedFile.mimeType ?? "application/octet-stream",
          } as any);

    if (file) {
      appendMessageFile({ file });
    }
  };

  const submitMessage = async (message: PurchaseMessage) => {
    clearErrors();

    if (isSubmittingMessage) {
      return;
    }

    if (!purchase.purchaseId) {
      setErrors(["purchase id is required"]);
      return;
    }

    setIsSubmittingMessage(true);
    try {
      const messageFilesToSubmit = getMessageValues("files") ?? messageFiles;
      const formData = new FormData();
      formData.append("purchaseId", String(purchase.purchaseId));
      formData.append("isActive", String(true));
      formData.append("senderId", String(user?.userId));
      formData.append("text", message.text?.trim() ?? "");

      if (messageFilesToSubmit.length && messageFilesToSubmit.length > 0) {
        messageFilesToSubmit.forEach((file, index) => {
          if (file.fileId && file.fileId > 0) {
            formData.append(`files[${index}].fileId`, String(file.fileId));
          }
          formData.append(`files[${index}].isPrimaryPhoto`, String(false));
          formData.append(`files[${index}].isActive`, String(true));
          formData.append(`files[${index}].PurchaseMessageId`, String(0));

          if (file.file) {
            if (Platform.OS === "web" && file.file instanceof File) {
              formData.append(`files[${index}].file`, file.file);
            } else if (isNativeFile(file.file)) {
              formData.append(`files[${index}].file`, {
                uri: file.file.uri,
                name: file.file.name,
                type: file.file.type ?? "application/octet-stream",
              } as any);
            }
          }
        });
      }

      const createdMessage = await createPurchaseMessageAsync(formData);
      setPurchaseMessages((currentMessages) => [
        ...currentMessages,
        createdMessage,
      ]);
      resetMessage();
    } catch (error: any) {
      setErrors(getErrors(error));
    } finally {
      setIsSubmittingMessage(false);
    }
  };

  const deleteMessage = async (message: PurchaseMessage) => {
    if (!message.purchaseMessageId || message.senderId !== user?.userId) {
      return;
    }

    try {
      await deletePurchaseMessage(message.purchaseMessageId);
      setPurchaseMessages((currentMessages) =>
        currentMessages.filter(
          (currentMessage) =>
            currentMessage.purchaseMessageId !== message.purchaseMessageId,
        ),
      );
    } catch (error: any) {
      setErrors(getErrors(error));
    }
  };

  const startEditingMessage = (message: PurchaseMessage) => {
    if (!message.purchaseMessageId || message.senderId !== user?.userId) {
      return;
    }

    setEditingMessageId(message.purchaseMessageId);
    setEditingMessageText(message.text ?? "");
    setOriginalMessageText(message.text ?? "");
  };

  const stopEditingMessage = () => {
    setEditingMessageId(undefined);
    setEditingMessageText("");
    setOriginalMessageText("");
  };

  const updateMessageOnBlur = async (message: PurchaseMessage) => {
    if (!message.purchaseMessageId || message.senderId !== user?.userId) {
      return;
    }

    const updatedText = editingMessageText.trim();
    if (updatedText === originalMessageText.trim()) {
      stopEditingMessage();
      return;
    }

    if (!updatedText) {
      setErrors(["message text is required"]);
      return;
    }

    if (isUpdatingMessage) {
      return;
    }

    setIsUpdatingMessage(true);
    try {
      const formData = new FormData();
      formData.append("text", updatedText);
      const updatedMessage = await updatePurchaseMessage(
        message.purchaseMessageId,
        formData,
      );

      setPurchaseMessages((currentMessages) =>
        currentMessages.map((currentMessage) =>
          currentMessage.purchaseMessageId === message.purchaseMessageId
            ? updatedMessage
            : currentMessage,
        ),
      );
      stopEditingMessage();
    } catch (error: any) {
      setErrors(getErrors(error));
    } finally {
      setIsUpdatingMessage(false);
    }
  };
  //#endregion

  //#region Checkbox Clicks
  const handleInPurchaseCheckboxClick = async (
    purchaseShoeId: number | undefined,
    value: boolean,
  ) => {
    clearErrors();

    if (!purchaseShoeId) {
      setErrors(["purchase shoe id is required"]);
      return;
    }

    setIsUpdatingInPurchase(true);
    try {
      await updateInPurchase(purchaseShoeId, { inPurchase: value });
      setPurchase((currentPurchase) => ({
        ...currentPurchase,
        purchaseShoes: currentPurchase.purchaseShoes?.map((purchaseShoe) =>
          purchaseShoe.purchaseShoeId === purchaseShoeId
            ? { ...purchaseShoe, inPurchase: value }
            : purchaseShoe,
        ),
      }));
    } catch (error: any) {
      setErrors(getErrors(error));
    } finally {
      setIsUpdatingInPurchase(false);
    }
  };
  //#endregion

  //#region useEffect
  useEffect(() => {
    if (!id) {
      setErrors(["id is required"]);
      navigation.navigate("index");

      return;
    }

    let isActive = true;

    const loadData = async () => {
      clearErrors();

      try {
        const response = await getSingleAsync(id);
        console.log(response);
        if (!isActive) {
          return;
        }

        setPurchase(response);

        const messagesResponse = await getAllPurchaseMessages({
          purchaseId: response.purchaseId,
          isActive: true,
        });
        if (isActive) {
          setPurchaseMessages(messagesResponse.viewModels ?? []);
        }
      } catch (error: any) {
        if (isActive && error.statusCode !== values.httpErrors.notFound) {
          setErrors(getErrors(error));
        }
      }
    };

    loadData();

    return () => {
      isActive = false;
    };
  }, [id, setErrors, navigation, clearErrors]);
  //#endregion

  return (
    <BasePage>
      <View style={{ marginBottom: 18, marginTop: 8 }}>
        <ThemedText type="title" style={{ fontSize: 28, lineHeight: 34 }}>
          Purchase details
        </ThemedText>
        <ThemedText
          style={{
            color: colorScheme === "dark" ? "#AAB4BB" : "#66727D",
            marginTop: 6,
          }}
        >
          Review the order and keep the conversation in one place.
        </ThemedText>
      </View>
      <AuthenticatedImageCarousel files={purchase.files ?? []} />
      {purchase.isSeller && (
        <Button
          buttonText={isEditable ? "Confirm" : "Edit"}
          onPress={isEditableOnClick}
          viewStyles={{ flex: 0, alignSelf: "flex-start", marginTop: 8 }}
        />
      )}

      <View
        style={[
          styles.sideBySide,
          {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 20,
            marginTop: 28,
          },
        ]}
      >
        <View
          style={{
            alignItems: "center",
            width: "50%",
          }}
        >
          <View
            style={{
              backgroundColor: colorScheme === "dark" ? "#24333F" : "#FFFFFF",
              borderColor: colorScheme === "dark" ? "#40515D" : "#E2DDD4",
              borderRadius: 8,
              borderWidth: 1,
              padding: 16,
              width: "100%",
            }}
          >
            <ThemedText
              type="subtitle"
              style={{ fontSize: 18, marginBottom: 10 }}
            >
              Items in this purchase
            </ThemedText>
            {purchase.purchaseShoes &&
              purchase.purchaseShoes.length > 0 &&
              purchase.purchaseShoes.map((item, index) => (
                <React.Fragment
                  key={item.purchaseShoeId ?? `purchase-shoe-${index}`}
                >
                  <View
                    style={{
                      borderTopColor: index ? dividerColor : "transparent",
                      borderTopWidth: index ? 1 : 0,
                      paddingTop: index ? 12 : 0,
                    }}
                  >
                    <ThemedText type="defaultSemiBold">
                      {item.nickName || `Shoe ${index + 1}`}
                    </ThemedText>
                  </View>
                  {purchase.isSeller && (
                    <>
                      <View style={styles.sideBySide}>
                        <ThemedText
                          style={{
                            color:
                              colorScheme === "dark" ? "#AAB4BB" : "#66727D",
                            fontSize: 14,
                          }}
                        >
                          Active
                        </ThemedText>
                        <Checkbox value={item.isActive} disabled />
                      </View>

                      {isEditable && (
                        <View style={styles.sideBySide}>
                          <ThemedText
                            style={{
                              color:
                                colorScheme === "dark" ? "#AAB4BB" : "#66727D",
                              fontSize: 14,
                            }}
                          >
                            Include in purchase
                          </ThemedText>
                          <Checkbox
                            value={item.inPurchase}
                            disabled={isUpdatingInPurchase}
                            onValueChange={(value) =>
                              handleInPurchaseCheckboxClick(
                                item.purchaseShoeId,
                                value,
                              )
                            }
                          />
                        </View>
                      )}
                    </>
                  )}
                </React.Fragment>
              ))}
          </View>
        </View>

        {purchase.isSeller && (
          <View
            style={{
              alignItems: "center",
              width: "50%",
            }}
          >
            <Button
              buttonText="Confirm Sale"
              onPress={() => {}}
              viewStyles={{ flex: 0, width: "80%" }}
            />
          </View>
        )}
      </View>

      <View style={{ marginTop: 32, width: "100%" }}>
        {/* TODO: Add date created to messages  */}
        {/* TODO: Add files to messages */}
        <ThemedText
          type="subtitle"
          style={{ fontSize: 20, marginBottom: 14, textAlign: "center" }}
        >
          Messages
        </ThemedText>
        {purchaseMessages.map((message) => {
          const isBuyerMessage = message.senderId === purchase.buyerId;
          const isOwnedMessage = message.senderId === user?.userId;
          const buyerMessageColor =
            colorScheme === "dark" ? "#164E63" : "#CFFAFE";
          const sellerMessageColor =
            colorScheme === "dark" ? "#365314" : "#ECFCCB";
          const messageColor = isBuyerMessage
            ? buyerMessageColor
            : sellerMessageColor;

          return (
            <View
              key={message.purchaseMessageId}
              style={{
                alignSelf: isBuyerMessage ? "flex-start" : "flex-end",
                backgroundColor: messageColor,
                borderRadius: 10,
                marginBottom: 12,
                padding: 12,
                width: "100%",
                maxWidth: 600,
              }}
            >
              {editingMessageId !== message.purchaseMessageId && (
                <View
                  style={{
                    alignItems: "center",
                    flexDirection: "row",
                    justifyContent: "flex-end",
                    paddingRight: 15,
                  }}
                >
                  <ThemedText
                    style={{ fontSize: 14, lineHeight: 20, marginRight: 25 }}
                  >
                    {message.senderDisplayName}
                  </ThemedText>
                  {isOwnedMessage && (
                    <Button
                      buttonText="x"
                      backgroundColor="red"
                      buttonStyles={{
                        height: 26,
                        minWidth: 26,
                        marginLeft: 8,
                      }}
                      onPress={() => deleteMessage(message)}
                      viewStyles={{ flex: 0 }}
                    />
                  )}
                </View>
              )}
              {editingMessageId === message.purchaseMessageId ? (
                <ThemedTextInput
                  placeHolderValue="Enter a message"
                  value={editingMessageText}
                  onChange={setEditingMessageText}
                  onBlur={() => updateMessageOnBlur(message)}
                  backgroundColor={messageColor}
                  borderColor="transparent"
                  styles={{ width: "100%" }}
                />
              ) : (
                <ThemedText
                  onPress={
                    isOwnedMessage
                      ? () => startEditingMessage(message)
                      : undefined
                  }
                  style={{
                    alignSelf: "flex-start",
                    lineHeight: 20,
                  }}
                >
                  {message.text}
                </ThemedText>
              )}
              {editingMessageId !== message.purchaseMessageId &&
                message.files?.map((file, index) => (
                  <ThemedText
                    key={`${file.fileId ?? file.imageURL ?? "file"}-${index}`}
                    style={{
                      alignSelf: "flex-start",
                      fontSize: 14,
                      lineHeight: 20,
                    }}
                  >
                    {file.description ?? file.imageURL ?? `File ${index + 1}`}
                  </ThemedText>
                ))}
            </View>
          );
        })}
      </View>

      <View
        style={{
          width: "100%",
          marginTop: 20,
        }}
      >
        <Button
          buttonText="Add File"
          onPress={pickMessageFile}
          buttonStyles={{ width: "100%", maxWidth: 200, minWidth: 200 }}
          viewStyles={{
            marginBottom: 20,
            alignSelf: "flex-start",
          }}
        />
        {/* TODO: Clean up text box a little. Might be a little too big or text too small  */}
        <View
          style={[
            { width: "100%", maxWidth: 1300 },
            isLargerThanMobile(width) && { flexDirection: "row" },
          ]}
        >
          <Controller
            control={messageControl}
            name="text"
            rules={{ required: "Message text is required" }}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue="Enter a message"
                value={value}
                onBlur={onBlur}
                multiline={true}
                onChange={onChange}
                styles={[
                  {
                    width: "100%",
                    height: "100%",
                    minHeight: 150,
                    marginBottom: 80,
                    maxWidth: values.dimensions.sideways / 1.5,
                  },
                  isLargerThanMobile(width) && {
                    flex: isLargerThanTablet(width) ? 1 : 0.9,
                    justifyContent: "center",
                    alignItems: "center",
                  },
                ]}
              />
            )}
          />
          <Button
            buttonText={isSubmittingMessage ? "Sending..." : "Submit Message"}
            onPress={handleMessageSubmit(submitMessage)}
            buttonStyles={[
              {
                width: "100%",
                maxWidth: 100,
                minWidth: 100,
                height: 100,
              },
            ]}
            viewStyles={
              isLargerThanMobile(width) && {
                flex: isLargerThanTablet(width) ? 1 : 0.9,
                justifyContent: "center",
                alignItems: "flex-start",
              }
            }
          />
          {isLargerThanMobile(width) && (
            <PurchaseMessageFiles
              messageFiles={messageFiles}
              colorScheme={colorScheme}
              dividerColor={dividerColor}
              removeMessageFile={removeMessageFile}
              width={width}
            />
          )}
        </View>
        {!isLargerThanMobile(width) && (
          <PurchaseMessageFiles
            messageFiles={messageFiles}
            colorScheme={colorScheme}
            dividerColor={dividerColor}
            removeMessageFile={removeMessageFile}
            width={width}
          />
        )}
      </View>
    </BasePage>
  );
};

type PurchaseMessageFilesProps = {
  readonly messageFiles: FieldArrayWithId<PurchaseMessage, "files", "id">[];
  readonly colorScheme: ColorSchemeName;
  readonly dividerColor: "#40515D" | "#E2DDD4";
  readonly removeMessageFile: UseFieldArrayRemove;
  readonly width: number;
};

const PurchaseMessageFiles = ({
  messageFiles,
  colorScheme,
  dividerColor,
  removeMessageFile,
  width,
}: PurchaseMessageFilesProps) => {
  return (
    <View
      style={{
        marginTop: 90,
        flex: isLargerThanTablet(width) ? 1 : undefined,
      }}
    >
      {messageFiles.map((messageFile, index) => (
        <View
          key={`${messageFile.file?.name ?? "file"}-${index}`}
          style={[
            {
              alignItems: "center",
              backgroundColor: colorScheme === "dark" ? "#24333F" : "#FFFFFF",
              borderColor: dividerColor,
              borderRadius: 8,
              borderWidth: 1,
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 10,
              padding: 10,
              width: "100%",
            },
          ]}
        >
          <ThemedText style={{ flex: 1, marginRight: 10 }}>
            {messageFile.file?.name ?? `File ${index + 1}`}
          </ThemedText>
          <Button
            buttonText="x"
            backgroundColor="red"
            buttonStyles={{ height: 30, minWidth: 30 }}
            onPress={() => removeMessageFile(index)}
            viewStyles={{ flex: 0, marginRight: 20 }}
          />
        </View>
      ))}
    </View>
  );
};

export default PurchaseDetailsScreen;
