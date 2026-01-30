
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/clerk-react'

function App() {
  return (
    <>
      <h1 className='text-3xl font-bold underline'></h1>

      <SignedOut>
        <SignInButton mode="modal"/>
      </SignedOut>

      <SignedIn>
        <p>You are logged in</p>
        <UserButton afterSignOutUrl="/" />
      </SignedIn>
    </>
  )
}

export default App
