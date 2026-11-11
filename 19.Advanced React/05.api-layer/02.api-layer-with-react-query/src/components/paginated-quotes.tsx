import { useState } from "react";
import { useQuery } from "react-query";
import { fetchQuoteByPage } from "../api/quoteApi";
import styled from "styled-components";
import { Quote } from "../api/types";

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

const CiteContainer = styled.cite`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AuthorText = styled.span`
  margin-bottom: 1px;
  font-size: 0.875rem;
  font-style: italic;
  font-weight: bold;
`;



const PageButton = styled.button<{ isLoading?: boolean }>`
  background-color: ${(props) => (props.isLoading ? "#CBD5E0" : "#4299E1")};
  color: ${(props) => (props.isLoading ? "#A0AEC0" : "#fff")};
  padding: 12px 16px;
  border: none;
  cursor: ${(props) => (props.isLoading ? "not-allowed" : "pointer")};
  min-width: 100px;
`;

const PageNumber = styled.span`
  font-size: 1.125rem;
  font-style: italic;
  padding-left: 15px;
  padding-right: 15px;
`;

const NextPageButton = styled.button<{ isLoading?: boolean }>`
  background-color: ${(props) => (props.isLoading ? "#CBD5E0" : "#4299E1")};
  color: ${(props) => (props.isLoading ? "#A0AEC0" : "#fff")};
  padding: 12px 16px;
  border: none;
  cursor: ${(props) => (props.isLoading ? "not-allowed" : "pointer")};
  min-width: 100px;
`;

const FetchingMessage = styled.p`
  width:100%;
  text-align: center;
  color: lightblue;
`;

const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PaginatedQuotes = () => {
    const [page, setPage] = useState(1);
    const { data: quotes, isLoading, isFetching, isError, isSuccess, isPreviousData } = useQuery(["quotes", page], () => fetchQuoteByPage(page), {
        keepPreviousData: true,
    });

    return <Container>
        <div>
            <Title>Paginated Quotes</Title>
            {isError ? (
                <ErrorMessage>There was a problem with fetching quotes</ErrorMessage>
            ) : null}
            {isLoading ? <LoadingMessage>Fetching quotes</LoadingMessage> : null}
            {isSuccess ? (
                <QuotesContainer>
                    <div>
                        <div>
                            {quotes?.quotes.map((quote: Quote) => (
                                <QuoteBlock key={quote.id}>
                                    <QuoteText>"{quote.quote}"</QuoteText>
                                    <CiteContainer>
                                        <div>
                                            <AuthorText>{quote.author}</AuthorText>
                                        </div>
                                    </CiteContainer>
                                </QuoteBlock>
                            ))}
                        </div>
                        <div>
                            {isFetching ? <FetchingMessage>Fetching...</FetchingMessage> : null}{" "}
                            <PaginationContainer>
                                <PageButton
                                    onClick={() => setPage((old) => Math.max(old - 1, 0))}
                                    disabled={page === 1}
                                >
                                    Previous
                                </PageButton>{" "}
                                <PageNumber>{page}</PageNumber>
                                <NextPageButton
                                    onClick={() => {
                                        if (!isPreviousData && quotes?.hasMore) {
                                            setPage((old) => old + 1);
                                        }
                                    }}
                                    disabled={isPreviousData || !quotes?.hasMore}
                                >
                                    Next
                                </NextPageButton>
                            </PaginationContainer>
                        </div>
                    </div>
                </QuotesContainer>
            ) : null}
        </div>
    </Container>
};

export default PaginatedQuotes;