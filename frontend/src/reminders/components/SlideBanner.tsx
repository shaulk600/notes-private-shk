type SlideBannerProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export const SlideBanner = ({
  isOpen,
  onClose,
  children,
}: SlideBannerProps) => {
  return (
    <div className={`overlay ${isOpen ? "show" : ""}`}>
      <div className="banner">
        <button className="close" onClick={onClose}>
          ✕
        </button>

        {children}
      </div>
    </div>
  );
};
