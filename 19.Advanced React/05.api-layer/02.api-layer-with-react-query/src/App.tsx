import "react-toastify/dist/ReactToastify.css";
import { QueryClient, QueryClientProvider } from "react-query";
import { ToastContainer } from "react-toastify";
// import FetchTopQuotes from "./components/top-quotes";
// import PaginatedQuotes from "./components/paginated-quotes";
// import InfiniteScrollQuotes from "./components/infinite-scroll-quotes";
import UpdateQuotes from "./components/updateQuotes";
import QueryCancellationWithAbortSignal from "./components/query-cancellation";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ToastContainer />
        <UpdateQuotes />
        {/* <FetchTopQuotes /> */}
        {/* <PaginatedQuotes /> */}
        {/* <InfiniteScrollQuotes /> */}
        <QueryCancellationWithAbortSignal />
      </QueryClientProvider>
    </>
  );
}

export default App;
