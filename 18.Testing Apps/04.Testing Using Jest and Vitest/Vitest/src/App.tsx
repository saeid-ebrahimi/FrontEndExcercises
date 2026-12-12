import { SIMPLE_POST } from "./components/01.Simple/dummy-data"
import { SimplePost, SimplePost1 } from "./components/01.Simple/SimplePost"

function App() {

  return (
    <>
      <SimplePost content={SIMPLE_POST.content} user={SIMPLE_POST.fullName} likesBy={SIMPLE_POST.likesBy} />
      <SimplePost1 {...SIMPLE_POST} />
    </>
  )
}

export default App
