import { currentStyles } from "@/styles/styles";
import React, { forwardRef } from "react";
import {
    ModalProps,
    Modal as ReactModal,
    ScrollView,
    useWindowDimensions,
} from "react-native";
import ThemedView from "./ThemedView";

const Modal = forwardRef<ReactModal, ModalProps>((props, ref) => {
  const { width } = useWindowDimensions();
  const styles = currentStyles(width);
  return (
    <ReactModal {...props} ref={ref}>
      <ScrollView nestedScrollEnabled={true}>
        <ThemedView style={styles.modalContainer}>
          <ThemedView style={styles.modalView}>{props.children}</ThemedView>
        </ThemedView>
      </ScrollView>
    </ReactModal>
  );
});

Modal.displayName = "Modal";

export default Modal;
