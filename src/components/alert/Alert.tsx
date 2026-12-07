import { type ReactNode } from "react";
import styles from "./Alert.module.css";

type AlertPropsType = {
  children: ReactNode;
};

const Alert = ({ children }: AlertPropsType) => {
  return <div className={styles.alert}>{children}</div>;
};

export default Alert;
