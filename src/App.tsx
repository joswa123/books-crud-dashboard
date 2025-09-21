// main.tsx or App.tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BooksList from "./BooksList";
const queryClient = new QueryClient();

export default function App() {
  return (
<div className="h-full overflow-hidden w-full ">
  <QueryClientProvider client={queryClient}>
    <div className="max-h-screen overflow-y-none w-full h-full">
      <BooksList />
    </div>
  </QueryClientProvider>
</div>

  );
}


