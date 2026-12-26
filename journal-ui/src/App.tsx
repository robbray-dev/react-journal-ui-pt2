import './App.css'
import EntryPage from './pages/entries-page/EntryPage'
import JournalPage from './pages/journal-page/JournalPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {

  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={ <JournalPage/>} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/entries" element={<EntryPage />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App
