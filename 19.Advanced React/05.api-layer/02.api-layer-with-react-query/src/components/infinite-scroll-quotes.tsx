import { useInView } from 'react-intersection-observer'
import { useInfiniteQuery } from 'react-query';
import { fetchQuoteByCursor } from '../api/quoteApi';
import { useEffect } from 'react';
import styled from 'styled-components';
import { Quote } from '../api/types';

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
  padding: 1rem;
  font-size: 1.5rem;
  font-style: italic;
  border-left: 4px solid #718096;
  background-color: #f7fafc;
  color: #4a5568;
  margin-bottom: 1rem;
`;

const QuoteText = styled.p`
  margin-bottom: 1rem;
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

const FetchingMessage = styled.p`
  width:100%;
  text-align: center;
  color: lightblue;
`;

export default function InfiniteScrollQuotes() {
    const { ref: loadMoreRef, inView } = useInView();

    const { data: quotes, isLoading, isFetchingNextPage, isError, isSuccess, fetchNextPage, hasNextPage } = useInfiniteQuery("quotes", ({ pageParam = 0 }) => fetchQuoteByCursor(pageParam), {
        getNextPageParam: (lastPage) => lastPage.nextCursor,
    })

    useEffect(() => {
        if (inView && !isFetchingNextPage && hasNextPage) {
            fetchNextPage();
        }
    }, [inView, isFetchingNextPage, hasNextPage, fetchNextPage]);

    return (
        <Container>
            <div>
                <Title>Infinite Scroll Quotes</Title>
                {isError ? (
                    <ErrorMessage>There was a problem with fetching quotes</ErrorMessage>
                ) : null}
                {isLoading ? <LoadingMessage>Fetching quotes</LoadingMessage> : null}
                {isSuccess ? (
                    <QuotesContainer>
                        <div>
                            <div>
                                {quotes?.pages.map((data) =>
                                    data.quotes.map((quote: Quote) => (
                                        <QuoteBlock key={quote.id}>
                                            <QuoteText>"{quote.quote}"</QuoteText>
                                            <CiteContainer>
                                                <div>
                                                    <AuthorText>{quote.author}</AuthorText>
                                                </div>
                                            </CiteContainer>
                                        </QuoteBlock>
                                    ))
                                )}
                                <div ref={loadMoreRef}></div>
                            </div>
                            {isFetchingNextPage ? <FetchingMessage>Fetching...</FetchingMessage> : null}{" "}
                        </div>
                    </QuotesContainer>
                ) : null}
            </div>
        </Container>
    );
}
