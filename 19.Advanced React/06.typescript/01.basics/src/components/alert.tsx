// requiring props

type TAlertVariantProps = {
  variant: "no-code";
}
  | {
    variant: "with-code";
    code: string;
  };
type TAlertProps = TAlertVariantProps &
{
  btnColor: string;
}

const Alert = (props: TAlertProps) => {
  if (props.variant === "no-code") {
    return (
      <div>
        <h3>No Code</h3>
        <button
          style={{
            backgroundColor: props.btnColor,
          }}
        >
          Click me!
        </button>
      </div>
    );
  } else {
    return (
      <div>
        <span>Code: {props.code}</span>
        <button
          style={{
            backgroundColor: props.btnColor,
          }}
        >
          Click me!
        </button>
      </div>
    );
  }
};

export default Alert;
