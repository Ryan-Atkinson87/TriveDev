import markLight from '../assets/trive-symbol.png';
import markDark from '../assets/trive-symbol-dark.png';
import { useTheme } from '../hooks/useTheme';

interface MarkProps {
  size?: number;
  className?: string;
}

export function Mark({ size = 32, className }: MarkProps) {
  const { theme } = useTheme();
  const src = theme === 'dark' ? markDark : markLight;

  return <img src={src} width={size} height={size} alt="Trive" className={className} />;
}
