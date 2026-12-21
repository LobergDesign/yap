export const useMenuLayout = () => {
  const isActive = useState(() => false);
  const ease = 'power1.inOut';
  const duration = 0.35;

  const toggle = () => {
    isActive.value = !isActive.value;
  };
  return {
    isActive,
    toggle,
    ease,
    duration,
  };
};
