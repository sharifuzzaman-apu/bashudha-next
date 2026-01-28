import { BUTTON_STYLES } from '@/src/lib/styles';

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export function PrimaryButton({
  children,
  onClick,
  type = 'button',
  disabled = false,
}: PrimaryButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={BUTTON_STYLES.primary}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick }: PrimaryButtonProps) {
  return (
    <button onClick={onClick} className={BUTTON_STYLES.secondary}>
      {children}
    </button>
  );
}

export function IconButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button onClick={onClick} className={BUTTON_STYLES.icon}>
      {children}
    </button>
  );
}

export function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className={BUTTON_STYLES.close}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1}
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>
  );
}
