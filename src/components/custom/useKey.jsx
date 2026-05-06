import { useEffect } from "react";

export function useKeyPress(key, callBackFunction) {
  useEffect(() => {
    const keyPress = (e) => {
      if (e.code === key) {
        callBackFunction();
      }
    };
    document.addEventListener("keydown", keyPress);
    return function () {
      document.removeEventListener("keydown", keyPress);
    };
  }, [callBackFunction, key]);
}
