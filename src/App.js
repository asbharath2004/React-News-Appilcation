import { useState } from 'react';
import './App.css';
import TimerApp from './components/TimerApp';
import News from './components/News';

function App() { 
  // Create a State to store the selected category 
  const[category,setCategory]=useState("general"); 

  return (
    <div className="App">
    <h1>News Appilication</h1> 
    <button onClick={() =>setCategory("general")}>General</button>
     <button onClick={() =>setCategory("technology")}>Technology</button>
      <button onClick={() =>setCategory("sports")}>Sports</button> 
       <button onClick={() =>setCategory("business")}>Business</button> 
        <button onClick={() =>setCategory("entertainment")}>Entertainment</button> 
         <button onClick={() =>setCategory("health")}>Health</button> 
           <button onClick={() =>setCategory("science")}>Science</button> 



      {/* Passing the category to the news */} 
      <News category={category}/>
    </div>
  );
}

export default App;
