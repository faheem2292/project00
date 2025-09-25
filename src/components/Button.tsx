import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClick?: () => void;
}

const Button = ({ children, onClick }: Props) => (
  <button
    onClick={onClick}
    className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
  >
    {children}
  </button>
);
export default Button;
