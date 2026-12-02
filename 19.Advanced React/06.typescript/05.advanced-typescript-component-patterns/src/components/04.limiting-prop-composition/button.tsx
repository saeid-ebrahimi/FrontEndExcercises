

type ButtonProps = {
  children: string;
};

type PrimaryButtonProps = {
  primary: boolean;
  secondary?: never;
};

type SecondaryButtonProps = {
  primary?: never;
  secondary: boolean;
};

const buildClassNames = (classes: { [key: string]: boolean }) => {
  let classNames = "";
  for (const [key, _] of Object.entries(classes)) {
    classNames += `${key} `
  }

  return classNames.trim();
}

export const Button = ({
  children,
  primary = false,
  secondary = false,
}: ButtonProps & (PrimaryButtonProps | SecondaryButtonProps)) => {
  const classNames = buildClassNames({ primary, secondary });

  return <button className={classNames}>{children}</button>;
};
