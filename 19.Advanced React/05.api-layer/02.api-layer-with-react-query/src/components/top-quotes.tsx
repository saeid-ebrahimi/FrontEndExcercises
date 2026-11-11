import { useQuery } from "react-query";
import styled from "styled-components";
import { fetchTopQuotes } from "../api/quoteApi";

interface Quote {
  id: string | number;
  quote: string;
  author: string;
}

const Container = styled.div`
  padding-top: 8px;
  max-width: 42rem;
  margin: auto;
`;

const Title = styled.h2`
  font-weight: bold;
  font-size: 1.5rem;
  margin-bottom: 4px;
`;

const ErrorMessage = styled.p`
  color: #e53e3e;
`;

const LoadingMessage = styled.p``;

const QuotesContainer = styled.div`
  max-height: 24rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const QuoteBlock = styled.blockquote`
  position: relative;
  padding: 12px;
  font-size: 1.125rem;
  font-style: italic;
  border-left: 4px solid #d1d5db;
  background-color: #f3f4f6;
  color: #6b7280;

  &:not(:last-child) {
    border-bottom: 1px solid #d1d5db;
  }
`;

const QuoteText = styled.p`
  margin-bottom: 4px;
`;

const AuthorCite = styled.cite`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

const AuthorInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const AuthorName = styled.span`
  margin-bottom: 1px;
  font-size: 0.875rem;
  font-style: italic;
  font-weight: bold;
`;

const FetchTopQuotes = () => {
  const {
    data: quotes,
    isLoading,
    isSuccess,
    isError,
  } = useQuery<Quote[]>("top-quotes", fetchTopQuotes);

  return (
    <Container>
      <div>
        <Title>Top Quotes</Title>
        {isError ? (
          <ErrorMessage>There was a problem with fetching quotes</ErrorMessage>
        ) : null}
        {isLoading ? <LoadingMessage>Fetching quotes...</LoadingMessage> : null}
        {isSuccess ? (
          <QuotesContainer>
            {quotes?.map((quote) => (
              <QuoteBlock key={quote.id} className="quote">
                <QuoteText>"{quote.quote}"</QuoteText>
                <AuthorCite>
                  <AuthorInfo>
                    <AuthorName>- {quote.author}</AuthorName>
                  </AuthorInfo>
                </AuthorCite>
              </QuoteBlock>
            ))}
          </QuotesContainer>
        ) : null}
      </div>
    </Container>
  );
};

export default FetchTopQuotes;