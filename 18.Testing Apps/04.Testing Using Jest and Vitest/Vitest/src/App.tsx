import { SIMPLE_POST } from "./components/01.1.EnhancedPost/dummy-data"
import { EnhancedPost } from "./components/01.1.EnhancedPost/EnhancedPost"
import { SimplePost } from "./components/01.Simple/SimplePost"

function App() {

  return (
    <>
      <SimplePost content={SIMPLE_POST.content} user={SIMPLE_POST.fullName} likesBy={SIMPLE_POST.likesBy} />
      <EnhancedPost {...SIMPLE_POST} />
    </>
  )
}

export default App
