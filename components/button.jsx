export const Button = ({ text = "add", func , className }) => {
  return (
    <button className = {className} onClick={func}>
      {text}
    </button>
  );
};
