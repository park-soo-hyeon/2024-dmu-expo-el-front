declare module 'react-modal' {
    import { ComponentType } from 'react';
  
    interface ModalProps {
      isOpen: boolean;
      onAfterOpen?: () => void;
      onRequestClose?: (event: React.MouseEvent | React.KeyboardEvent) => void;
      closeTimeoutMS?: number;
      style?: {
        content?: React.CSSProperties;
        overlay?: React.CSSProperties;
      };
      contentLabel?: string;
      ariaHideApp?: boolean;
      shouldFocusAfterRender?: boolean;
      shouldCloseOnOverlayClick?: boolean;
      shouldCloseOnEsc?: boolean;
      parentSelector?: () => HTMLElement;
      aria?: {
        [key: string]: string;
      };
      data?: {
        [key: string]: string;
      };
      role?: string;
      overlayClassName?: string;
      bodyOpenClassName?: string;
      htmlOpenClassName?: string;
      className?: string;
      portalClassName?: string;
      overlayRef?: (node: HTMLElement | null) => void;
      contentRef?: (node: HTMLElement | null) => void;
      id?: string;
      testId?: string;
      appElement?: HTMLElement | null;
    }
  
    const Modal: ComponentType<ModalProps>;
  
    export default Modal;
  }
  