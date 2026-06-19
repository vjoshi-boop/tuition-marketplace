type Props = {
  children: React.ReactNode;
  htmlFor?: string;
};

export default function FormLabel({
  children,
  htmlFor,
}: Props) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-medium text-gray-700"
    >
      {children}
    </label>
  );
}