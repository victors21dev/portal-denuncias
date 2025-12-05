import "./style.css";

export const Input = ({ type, placeholder, ...rest }) => (
  <input
    className="text-white border-2 border-blue-600 py-2 px-4 rounded"
    type={type}
    placeholder={placeholder}
    {...rest}
  />
);
