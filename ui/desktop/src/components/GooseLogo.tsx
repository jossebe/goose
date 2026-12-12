import { Goose } from './icons/Goose';
import { cn } from '../utils';

interface GooseLogoProps {
  className?: string;
  size?: 'default' | 'small';
  hover?: boolean;
}

export default function GooseLogo({ className = '', size = 'default' }: GooseLogoProps) {
  const frame = size === 'default' ? 'w-16 h-16' : 'w-8 h-8';

  return (
    <div className={cn(className, frame, 'relative')}>
      <Goose className={cn(frame, 'absolute left-0 bottom-0')} />
    </div>
  );
}
