interface TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'small';
  className?: string;
  children: React.ReactNode;
}

const Text: React.FC<TextProps> = ({ 
  children, 
  variant = 'body', 
  className = '' 
}) => {
  const variants = {
    h1: 'text-4xl font-bold text-gray-900',
    h2: 'text-3xl font-bold text-gray-800',
    h3: 'text-2xl font-semibold text-gray-700',
    body: 'text-base text-gray-600',
    small: 'text-sm text-gray-500'
  };

  const Tag = variant.startsWith('h') ? variant : 'p';

  return (
    <Tag className={`${variants[variant]} ${className}`}>
      {children}
    </Tag>
  );
};

export default Text;