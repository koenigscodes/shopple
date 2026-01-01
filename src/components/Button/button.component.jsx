

const Button = ({ buttonText, className, type, ...otherprops }) => {
  return (
    <button
      type={type}
      className={className}
      {...otherprops}
    >
      {buttonText}
    </button>
  )
}

export default Button;