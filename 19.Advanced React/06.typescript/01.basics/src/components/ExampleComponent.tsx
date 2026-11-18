// empty Object as Type: this accept any value except nul and undefined
// type ExampleComponentProps = { data: {} };
// if we want to the only valid value for object to be empty object wwe should use Record<string, never>
type ExampleComponentProps = { data: Record<string, never> };

export const ExampleComponent = (props: ExampleComponentProps) => {
    return <div />
}