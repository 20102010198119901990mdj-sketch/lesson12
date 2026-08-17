import { BrowserRouter, Routes, Route } from 'react-router-dom';

import All from './Pages/All/All';
import Active from './Pages/Active/Active';
import Completed from './Pages/Completed/Completed';
import Important from './Pages/Important/Important';
import Trash from './Pages/Trash/Trash';
import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import './style.css';
import { useState } from 'react';

function App() {
  const [todoList, setTodoList] = useState([]);
  return (
    <BrowserRouter>
      <div className="wrapper">
        <Header todoList={todoList} setTodoList={setTodoList} />

        <Routes >
          <Route path='/' element={<All todoList={todoList} setTodoList={setTodoList} />} />
          <Route path='/active' element={<Active todoList={todoList} setTodoList={setTodoList} />} />
          <Route path='/completed' element={<Completed todoList={todoList} setTodoList={setTodoList} />} />
          <Route path='/important' element={<Important todoList={todoList} setTodoList={setTodoList} />} />
          <Route path='/trash' element={<Trash todoList={todoList} setTodoList={setTodoList} />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
