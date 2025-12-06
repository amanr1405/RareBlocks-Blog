import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Heroic from './components/Heroic.jsx'
import Post from './Post.jsx'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import SinglePost from './Singlepost.jsx'
import Error from './components/Error.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='/posts/:id' element={<SinglePost />} />
        <Route path='/allposts' element={<Post />} />
        <Route path='*' element={<Error />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
