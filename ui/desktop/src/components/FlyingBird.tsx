import { Goose } from './icons/Goose';

interface FlyingBirdProps {
  className?: string;
}

export default function FlyingBird({ className = '' }: FlyingBirdProps) {
  return (
    <div className={`animate-pulse ${className}`}>
      <Goose className="w-4 h-4" />
    </div>
  );
}
