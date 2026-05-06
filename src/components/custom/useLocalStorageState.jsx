import { useEffect, useState } from "react";

export function useLocalStorageState(initValue, keyName) {
  let [value, setValue] = useState(() => {
    //is initValue have an value the return data from the localStorge
    //else make the init data in the local torage = [ ]
    return localStorage.getItem(keyName)
      ? JSON.parse(localStorage.getItem(keyName))
      : initValue;
  });
  useEffect(() => {
    const whatchedMoves = JSON.stringify(value);
    window.localStorage.setItem(keyName, whatchedMoves);
  }, [keyName, value]);
  return [value, setValue];
}
