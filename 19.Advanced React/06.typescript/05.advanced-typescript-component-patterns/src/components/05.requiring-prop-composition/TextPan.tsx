import { ComponentPropsWithoutRef } from "react";
import { JSX } from "react/jsx-runtime";

type TextPanProps = {
  children: string;
};

type NotShortTextProps = TextPanProps & {
  short?: false;
};

type ShortTextProps = TextPanProps & {
  short: true;
  expanded?: boolean;
} & ComponentPropsWithoutRef<"div">;

const shortString = (string: string, length = 50) =>
  string.slice(0, length) + "…";

function TextPan(props: NotShortTextProps): JSX.Element;
function TextPan(props: ShortTextProps): JSX.Element;

function TextPan(props: TextPanProps & {
  short?: boolean;
  expanded?: boolean;
}) {
  const { short, expanded, children, ...otherProps } = props;
  const shouldTruncate = short && !expanded;
  return (
    <div aria-expanded={!!expanded} {...otherProps}>
      {shouldTruncate ? shortString(children) : children}
    </div>
  );
};

export default TextPan;
