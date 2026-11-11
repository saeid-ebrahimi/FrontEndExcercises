import { useMutation, useQueryClient } from "react-query";
import { postQuote, resetQuotes } from "../api/quoteApi";
import { ChangeEvent, SubmitEvent, MouseEvent, useState } from "react";
import { toast } from "react-toastify";
import styled from "styled-components";

const Container = styled.div`
  padding: 8px;
  max-width: 42rem;
  margin: auto;
`;

const Title = styled.h2`
  font-weight: bold;
  font-size: 1.5rem;
  margin-bottom: 4px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 32rem;
  margin: auto;
  text-align: left;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Label = styled.label``;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  height: 48px;
  font-size: 1.5rem;
  color: #2d3748;
  background-color: #f7fafc;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  outline: none;
  transition: all 0.2s ease-in-out;

  /* Placeholder styling */
  &::placeholder {
    color: #a0aec0;
  }

  /* Focus and Hover effects */
  &:hover {
    border-color: #cbd5e0;
  }

  &:focus {
    border-color: #4299e1;
    background-color: #ffffff;
    box-shadow: 0 0 0 4px rgba(66, 153, 225, 0.15);
  }
`;
const Button = styled.button<{ isLoading?: boolean }>`
  background-color: ${(props) => (props.isLoading ? "#CBD5E0" : "#4299E1")};
  color: ${(props) => (props.isLoading ? "#A0AEC0" : "#fff")};
  padding: 12px 16px;
  border: none;
  cursor: ${(props) => (props.isLoading ? "not-allowed" : "pointer")};
`;

const DEFAULT_VALUES = { author: "", quote: "" };

const UpdateQuotes = () => {
    const queryClient = useQueryClient();

    const createQuoteMutation = useMutation(postQuote);
    const resetQuotesMutation = useMutation(() => resetQuotes());

    const [form, setForm] = useState(DEFAULT_VALUES);

    const onChange = (event: ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({
            ...prev,
            [event.target.name]: event.target.value,
        }));
    };

    const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const { author, quote } = form;
        if (!author?.trim()) {
            toast.error("Enter The Author Field Please.");
            return;
        }
        if (!quote?.trim()) {
            toast.error("Enter The Quote Field Please");
            return;
        }

        await createQuoteMutation.mutateAsync(form, {
            onSuccess: () => {
                setForm(DEFAULT_VALUES);
                queryClient.invalidateQueries(["top-quotes"]);
                toast.success("Create quote was Successful");
            },
        });
    };

    const onReset = (event: MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        resetQuotesMutation.mutate(undefined, {
            onSuccess: () => {
                queryClient.invalidateQueries(["top-quotes"]);
                toast.success("Quote reset was successful");
            },
        });
    };

    return (
        <Container>
            <Title>Create quote</Title>
            <Form onSubmit={onSubmit}>
                <FormGroup>
                    <Label>Author</Label>
                    <Input
                        type="text"
                        name="author"
                        value={form.author}
                        onChange={onChange}
                    />
                </FormGroup>
                <FormGroup>
                    <Label>Quote</Label>
                    <Input
                        type="text"
                        name="quote"
                        value={form.quote}
                        onChange={onChange}
                    />
                </FormGroup>
                <div style={{ textAlign: "center" }}>
                    <Button
                        type="submit"
                        isLoading={createQuoteMutation.isLoading}
                        disabled={createQuoteMutation.isLoading}
                    >
                        {createQuoteMutation.isLoading
                            ? "Creating quote..."
                            : "Create quote"}
                    </Button>
                    <Button
                        type="button"
                        onClick={onReset}
                        isLoading={resetQuotesMutation.isLoading}
                        disabled={resetQuotesMutation.isLoading}
                    >
                        {resetQuotesMutation.isLoading ? "Resetting..." : "Reset quotes"}
                    </Button>
                </div>
            </Form>
        </Container>
    );
};

export default UpdateQuotes;