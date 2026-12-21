import { useCallback, useState } from 'react';

export interface AccordionController {
  readonly openId: string | null;
  readonly isOpen: (id: string) => boolean;
  readonly toggle: (id: string) => void;
}

export function useAccordion(initialOpenId: string | null = null): AccordionController {
  const [openId, setOpenId] = useState<string | null>(initialOpenId);

  const isOpen = useCallback((id: string) => openId === id, [openId]);

  const toggle = useCallback((id: string) => {
    setOpenId((current) => (current === id ? null : id));
  }, []);

  return { openId, isOpen, toggle };
}
