import { useState, useEffect, useCallback, RefObject } from 'react';

interface UseEvasiveNoButtonProps {
  noButtonRef: RefObject<HTMLButtonElement | null>;
  yesButtonRef: RefObject<HTMLButtonElement | null>;
}

interface Position {
  x: number;
  y: number;
}

const PROXIMITY_THRESHOLD = 100;
const BUTTON_MARGIN = 20;

export function useEvasiveNoButton({ noButtonRef, yesButtonRef }: UseEvasiveNoButtonProps) {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [isInitialized, setIsInitialized] = useState(false);

  const getRandomPosition = useCallback((): Position => {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const noButton = noButtonRef.current;
    const yesButton = yesButtonRef.current;

    if (!noButton || !yesButton) {
      return { x: viewportWidth / 2 + 200, y: viewportHeight / 2 };
    }

    const noButtonWidth = noButton.offsetWidth;
    const noButtonHeight = noButton.offsetHeight;
    const yesButtonRect = yesButton.getBoundingClientRect();

    let attempts = 0;
    const maxAttempts = 50;

    while (attempts < maxAttempts) {
      const x = Math.random() * (viewportWidth - noButtonWidth - 2 * BUTTON_MARGIN) + BUTTON_MARGIN + noButtonWidth / 2;
      const y = Math.random() * (viewportHeight - noButtonHeight - 2 * BUTTON_MARGIN) + BUTTON_MARGIN + noButtonHeight / 2;

      const noButtonLeft = x - noButtonWidth / 2;
      const noButtonTop = y - noButtonHeight / 2;
      const noButtonRight = x + noButtonWidth / 2;
      const noButtonBottom = y + noButtonHeight / 2;

      const overlapsYes = !(
        noButtonRight < yesButtonRect.left ||
        noButtonLeft > yesButtonRect.right ||
        noButtonBottom < yesButtonRect.top ||
        noButtonTop > yesButtonRect.bottom
      );

      if (!overlapsYes) {
        return { x, y };
      }

      attempts++;
    }

    return { x: viewportWidth / 2 + 200, y: viewportHeight / 2 };
  }, [noButtonRef, yesButtonRef]);

  const initializePosition = useCallback(() => {
    if (!isInitialized && noButtonRef.current && yesButtonRef.current) {
      const newPosition = getRandomPosition();
      setPosition(newPosition);
      setIsInitialized(true);
    }
  }, [isInitialized, noButtonRef, yesButtonRef, getRandomPosition]);

  useEffect(() => {
    initializePosition();
  }, [initializePosition]);

  useEffect(() => {
    const handleResize = () => {
      if (isInitialized) {
        const newPosition = getRandomPosition();
        setPosition(newPosition);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isInitialized, getRandomPosition]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const noButton = noButtonRef.current;
      if (!noButton) return;

      const rect = noButton.getBoundingClientRect();
      const buttonCenterX = rect.left + rect.width / 2;
      const buttonCenterY = rect.top + rect.height / 2;

      const distance = Math.sqrt(
        Math.pow(e.clientX - buttonCenterX, 2) + Math.pow(e.clientY - buttonCenterY, 2)
      );

      if (distance < PROXIMITY_THRESHOLD) {
        const newPosition = getRandomPosition();
        setPosition(newPosition);
      }
    },
    [noButtonRef, getRandomPosition]
  );

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      const newPosition = getRandomPosition();
      setPosition(newPosition);
    },
    [getRandomPosition]
  );

  return {
    position,
    handleMouseMove,
    handleTouchStart,
  };
}
