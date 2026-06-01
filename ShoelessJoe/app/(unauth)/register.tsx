import ErrorMessage from "@/components/ErrorMessage";
import BasePage from "@/components/pages/BasePage";
import RequiredStar from "@/components/RequiredStar";
import { ThemedText } from "@/components/themed-text";
import ThemedTextInput from "@/components/ThemedTextInput";
import ThemedView from "@/components/ThemedView";
import { getErrors } from "@/helpers/axiosHelper";
import { scrollTo } from "@/helpers/componentHelper";
import { isMobile, isTablet } from "@/helpers/demisionHelper";
import {
  EMAIL_REGEX,
  PASSWORD_REGEX,
  PHONE_REGEX,
} from "@/helpers/regularExpression";
import { valueIsRequiredMessage } from "@/helpers/valueJSONHelper";
import { LoginModel } from "@/models/LoginModel";
import { isUserModel } from "@/models/UserModel";
import { createAsync, loginAsync } from "@/services/UserService";
import { globalStyles } from "@/styles/styles";
import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, StyleSheet, useWindowDimensions } from "react-native";
import values from "../../app.json";
import Button from "../../components/Button";
import { useAuth } from "../../helpers/context/AuthProvider";

type LoginFormData = {
  email: string;
  password: string;
};

type RegisterFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
};

const RegisterScreen = () => {
  const scrollViewRef = useRef<ScrollView | null>(null);
  const { login, setErrors, setOkMessage } = useAuth();
  const { width } = useWindowDimensions();

  const {
    handleSubmit: handleLoginSubmit,
    control: loginControl,
    setValue: setLoginValues,
    formState: { errors: loginErrors },
  } = useForm<LoginFormData>();

  const {
    handleSubmit: handleRegisterSubmit,
    control: registerControl,
    getValues: getRegisterValues,
    reset: registerReset,
    formState: { errors: registerErrors },
  } = useForm<RegisterFormData>();

  async function onLoginSubmit(data: LoginModel): Promise<void> {
    setErrors([]);

    const response = await loginAsync(data);

    if (isUserModel(response)) {
      login(response);
    } else {
      const errorList = getErrors(response);
      setErrors(errorList);
    }
  }

  async function onRegisterSubmit(data: any): Promise<void> {
    if (!setOkMessage) {
      return;
    }

    setOkMessage(values.emptyString);
    setErrors([]);

    const response = await createAsync(data);

    if (isUserModel(response)) {
      setLoginValues("email", getRegisterValues("email"));
      registerReset();

      if (response.message) {
        setOkMessage(response.message);
      }

      scrollTo(scrollViewRef);
    } else {
      const errors = getErrors(response);
      setErrors(errors);
      scrollTo(scrollViewRef);
    }
  }

  const registerStyles = StyleSheet.create({
    registerContainer: {
      paddingTop: isMobile(width) ? 60 : 0,
      paddingBottom: isMobile(width) ? 20 : 0,
    },
    registerDivs: {
      paddingHorizontal: isTablet(width) ? 20 : 100,
    },
  });

  return (
    <BasePage>
      <ThemedView style={isMobile(width) ? null : globalStyles.pageContainer}>
        <ThemedView
          style={
            isMobile(width)
              ? null
              : [globalStyles.centeredDivs, registerStyles.registerDivs]
          }
        >
          <ThemedText type="title" style={globalStyles.h1}>
            {values.login.title}
          </ThemedText>
          <ThemedText>
            {values.register.fields.email}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={loginControl}
            defaultValue={values.emptyString}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue={values.register.fields.email}
                styles={globalStyles.input}
                onBlur={onBlur}
                value={value}
                onChange={onChange}
              />
            )}
            name="email"
            rules={{
              required: valueIsRequiredMessage(values.register.fields.email),
              maxLength: values.dataValidation.maxLength,
              pattern: {
                value: EMAIL_REGEX,
                message: values.register.dataValidation.invalidEmailAddress,
              },
            }}
          />
          {loginErrors.email && (
            <ErrorMessage message={loginErrors.email.message} />
          )}

          <ThemedText>
            {values.register.fields.password}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={loginControl}
            defaultValue={values.emptyString}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue={values.register.fields.password}
                styles={globalStyles.input}
                onBlur={onBlur}
                value={value}
                secureTextEntry={true}
                onChange={onChange}
              />
            )}
            name="password"
            rules={{
              required: valueIsRequiredMessage(values.register.fields.password),
            }}
          />

          {loginErrors.password && (
            <ErrorMessage message={loginErrors.password.message} />
          )}

          <Button
            buttonText={values.login.title}
            buttonStyles={globalStyles.button}
            onPress={handleLoginSubmit(onLoginSubmit)}
          />
        </ThemedView>
        <ThemedView
          style={[
            registerStyles.registerContainer,
            isMobile(width)
              ? null
              : [globalStyles.centeredDivs, registerStyles.registerDivs],
          ]}
        >
          <ThemedText type="title" style={globalStyles.h1}>
            {values.register.title}
          </ThemedText>
          <ThemedText>
            {values.register.fields.firstName}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={registerControl}
            defaultValue={values.emptyString}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue={values.register.fields.firstName}
                styles={globalStyles.input}
                onBlur={onBlur}
                value={value}
                onChange={onChange}
              />
            )}
            name="firstName"
            rules={{
              required: valueIsRequiredMessage(
                values.register.fields.firstName,
              ),
              maxLength: values.dataValidation.maxLength,
            }}
          />
          {registerErrors.firstName && (
            <ErrorMessage message={registerErrors.firstName.message} />
          )}

          <ThemedText>
            {values.register.fields.lastName}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={registerControl}
            defaultValue={values.emptyString}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue={values.register.fields.lastName}
                styles={globalStyles.input}
                onBlur={onBlur}
                value={value}
                onChange={onChange}
              />
            )}
            name="lastName"
            rules={{
              required: valueIsRequiredMessage(values.register.fields.lastName),
              maxLength: values.dataValidation.maxLength,
            }}
          />
          {registerErrors.lastName && (
            <ErrorMessage message={registerErrors.lastName.message} />
          )}

          <ThemedText>
            {values.register.fields.email}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={registerControl}
            defaultValue={values.emptyString}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue={values.register.fields.email}
                styles={globalStyles.input}
                onBlur={onBlur}
                value={value}
                onChange={onChange}
              />
            )}
            name="email"
            rules={{
              required: valueIsRequiredMessage(values.register.fields.email),
              pattern: {
                value: EMAIL_REGEX,
                message: values.register.dataValidation.invalidEmailAddress,
              },
            }}
          />

          {registerErrors.email && (
            <ErrorMessage message={registerErrors.email.message} />
          )}

          <ThemedText>
            {values.register.fields.phoneNumber}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={registerControl}
            defaultValue={values.emptyString}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue={values.register.fields.phoneNumber}
                styles={globalStyles.input}
                onBlur={onBlur}
                value={value}
                onChange={onChange}
              />
            )}
            name="phoneNumber"
            rules={{
              required: valueIsRequiredMessage(
                values.register.fields.phoneNumber,
              ),
              pattern: {
                value: PHONE_REGEX,
                message: values.register.dataValidation.invalidPhoneNumber,
              },
            }}
          />

          {registerErrors.phoneNumber && (
            <ErrorMessage message={registerErrors.phoneNumber.message} />
          )}

          <ThemedText>
            {values.register.fields.password}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={registerControl}
            defaultValue={values.emptyString}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue={values.register.fields.password}
                styles={globalStyles.input}
                onBlur={onBlur}
                value={value}
                secureTextEntry={true}
                onChange={onChange}
              />
            )}
            name="password"
            rules={{
              required: valueIsRequiredMessage(values.register.fields.password),
              pattern: {
                value: PASSWORD_REGEX,
                message: values.register.dataValidation.passwordInvalid,
              },
            }}
          />

          {registerErrors.password && (
            <ErrorMessage message={registerErrors.password.message} />
          )}

          <ThemedText>
            {values.register.fields.confirmPassword}
            <RequiredStar />
          </ThemedText>
          <Controller
            control={registerControl}
            defaultValue={values.emptyString}
            render={({ field: { onChange, onBlur, value } }) => (
              <ThemedTextInput
                placeHolderValue={values.register.fields.confirmPassword}
                styles={globalStyles.input}
                onBlur={onBlur}
                value={value}
                secureTextEntry={true}
                onChange={onChange}
              />
            )}
            name="confirmPassword"
            rules={{
              required: valueIsRequiredMessage(
                values.register.fields.confirmPassword,
              ),
              validate: (value) =>
                value === getRegisterValues("password") ||
                values.register.dataValidation.passwordsNotMatch,
            }}
          />

          {registerErrors.confirmPassword && (
            <ErrorMessage message={registerErrors.confirmPassword.message} />
          )}

          <Button
            buttonText={values.register.title}
            buttonStyles={globalStyles.button}
            onPress={handleRegisterSubmit(onRegisterSubmit)}
          />
        </ThemedView>
      </ThemedView>
    </BasePage>
  );
};

export default RegisterScreen;
