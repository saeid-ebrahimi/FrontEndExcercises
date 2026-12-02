import { Button } from "./button";

export const PolymorphicComponent = () => {
  return (
    <div>
      <Button type='button'>
        This is a button
      </Button>
      <Button as='a' href='https://google.com'>
        This is a link
      </Button>
    </div>
  );
};
