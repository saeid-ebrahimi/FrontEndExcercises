import "react-toastify/dist/ReactToastify.css";
import { QueryClient, QueryClientProvider } from "react-query";
import { ToastContainer } from "react-toastify";
// import FetchTopQuotes from "./components/top-quotes";
// import PaginatedQuotes from "./components/paginated-quotes";
import UpdateQuotes from "./components/updateQuotes";
import InfiniteScrollQuotes from "./components/infinite-scroll-quotes";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ToastContainer />
        <UpdateQuotes />
        {/* <FetchTopQuotes /> */}
        {/* <PaginatedQuotes /> */}
        <InfiniteScrollQuotes />
      </QueryClientProvider>
    </>
  );
}

export default App;
