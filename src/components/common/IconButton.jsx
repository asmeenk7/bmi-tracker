export default function IconButton({ icon, label, onClick, ...rest }) {
  return (
    <button type="button" className="icon-btn" onClick={onClick} {...rest}>
      {icon}
      {label}
    </button>
  );
}
