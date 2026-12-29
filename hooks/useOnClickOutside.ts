import { type RefObject, useEffect } from 'react';

const useOnClickOutside = (ref: RefObject<HTMLDivElement | null>, handler: () => void): void => {
  useEffect(() => {
    const listener = (event: MouseEvent) => {
      if (!ref.current || !(event.target instanceof Node) || ref.current.contains(event.target)) {
        return;
      }
      handler();
    };

    document.addEventListener('mousedown', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
    };
  }, [ref, handler]);
};

export default useOnClickOutside;
