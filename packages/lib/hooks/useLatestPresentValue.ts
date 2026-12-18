import { useRef, RefObject } from "react";

const useLatestPresentValue = <T>(value: T): RefObject<T> => {
  const ref = useRef<T>(value);

  if (value) ref.current = value;

  return ref;
};

export default useLatestPresentValue;
