import ErrorMessage from "@/components/ErrorMessage";
import RequiredStar from "@/components/RequiredStar";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import ThemedTextInput from "@/components/ThemedTextInput";
import { valueIsRequiredMessage } from "@/helpers/valueJSONHelper";
import { globalStyles } from "@/styles/styles";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, StyleSheet } from "react-native";
import values from "../../app.json";
import Button from "../../components/Button";

function onLoginSubmit(data: any) {
  console.log(data);
}

function onRegisterSubmit(data: any) {
  console.log(data);
}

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

export default function RegisterScreen() {
  const {
    handleSubmit: handleSubmitA,
    control: controlA,
    formState: { errors: errorsA },
  } = useForm<LoginFormData>();

  const {
    handleSubmit: handleSubmitB,
    control: controlB,
    formState: { errors: errorsB },
  } = useForm<RegisterFormData>();

  return (
    <ScrollView style={registerStyles.view}>
      <ThemedView>
        <ThemedText type="title" style={globalStyles.h1}>
          {values.login.title}
        </ThemedText>
        <ThemedText>
          {values.register.fields.email}
          <RequiredStar />
        </ThemedText>
        <Controller
          control={controlA}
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
          }}
        />
        {errorsA.email && <ErrorMessage message={errorsA.email.message} />}

        <ThemedText>
          {values.register.fields.password}
          <RequiredStar />
        </ThemedText>
        <Controller
          control={controlA}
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

        {errorsA.password && (
          <ErrorMessage message={errorsA.password.message} />
        )}

        <Button
          buttonText={values.login.title}
          buttonStyles={globalStyles.button}
          onPress={handleSubmitA(onLoginSubmit)}
        />
      </ThemedView>

      <ThemedView style={registerStyles.registerContainer}>
        <ThemedText type="title" style={globalStyles.h1}>
          {values.register.title}
        </ThemedText>
        <ThemedText>
          {values.register.fields.firstName}
          <RequiredStar />
        </ThemedText>
        <Controller
          control={controlB}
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
            required: valueIsRequiredMessage(values.register.fields.firstName),
          }}
        />
        {errorsB.firstName && (
          <ErrorMessage message={errorsB.firstName.message} />
        )}

        <ThemedText>
          {values.register.fields.lastName}
          <RequiredStar />
        </ThemedText>
        <Controller
          control={controlB}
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
          }}
        />
        {errorsB.lastName && (
          <ErrorMessage message={errorsB.lastName.message} />
        )}

        <ThemedText>
          {values.register.fields.lastName}
          <RequiredStar />
        </ThemedText>
        <Controller
          control={controlB}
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
          }}
        />

        {errorsB.email && <ErrorMessage message={errorsB.email.message} />}

        <ThemedText>
          {values.register.fields.phoneNumber}
          <RequiredStar />
        </ThemedText>
        <Controller
          control={controlB}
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
          }}
        />

        {errorsB.phoneNumber && (
          <ErrorMessage message={errorsB.phoneNumber.message} />
        )}

        <ThemedText>
          {values.register.fields.password}
          <RequiredStar />
        </ThemedText>
        <Controller
          control={controlB}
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

        {errorsB.password && (
          <ErrorMessage message={errorsB.password.message} />
        )}

        <ThemedText>
          {values.register.fields.confirmPassword}
          <RequiredStar />
        </ThemedText>
        <Controller
          control={controlB}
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
          }}
        />

        {errorsB.confirmPassword && (
          <ErrorMessage message={errorsB.confirmPassword.message} />
        )}

        <Button
          buttonText={values.register.title}
          buttonStyles={globalStyles.button}
          onPress={handleSubmitB(onRegisterSubmit)}
        />
      </ThemedView>
    </ScrollView>
  );
}

const registerStyles = StyleSheet.create({
  registerContainer: {
    paddingTop: 60,
    paddingBottom: 20,
  },
  view: {
    margin: 0,
  },
});
