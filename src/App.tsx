import './App.css'
import FeedPage from './pages/feed'
import FeiPage from './pages/fei'

const FEI_PATH = '/fei'

function isFeiPage() {
  return window.location.pathname.replace(/\/+$/, '').endsWith(FEI_PATH)
}

function App() {

  return (
    <>
      {isFeiPage() ? <FeiPage /> : <FeedPage />}
    </>
  )
}

export default App
// mr-test overlap
