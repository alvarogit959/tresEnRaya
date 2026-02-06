import { TouchableOpacity, Text, TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title?: string;
  styles?: string;
  children?: React.ReactNode;
}

export function Button({ 
  title, 
  styles = '', 
  children,
  onPress,
  disabled = false,
  ...props 
}: ButtonProps) {
  return (
    <TouchableOpacity
      className={`py-3 px-6 rounded-lg ${disabled ? 'bg-gray-400' : 'bg-blue-500 active:bg-blue-600'} ${styles}`}
      onPress={onPress}
      disabled={disabled}
      {...props}
    >
      {children || <Text className="text-white text-lg font-bold text-center">{title}</Text>}
    </TouchableOpacity>
  );
}