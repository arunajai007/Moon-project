import { useState } from "react";
import "./App.css"

function App(){
  const [mood,setMood] = useState("");

  return(
    <div className={`container ${mood}`}>
      <h2> How are you feeling today? </h2>

      <div className="buttons">
        <button onClick={()=>setMood("happy")}>Happy 😀</button>
        <button onClick={()=>setMood("calm")}> Calm 😌</button>
        <button onClick={()=>setMood("sad")}> sad 😔</button>
      </div>

      <h3> Current Mood: {mood || "none"}</h3>

      {mood === "calm" && <div className="moon"></div>}
      {mood === "happy" && <div className="sun"></div>}
      {mood === "sad" && <div className="cloud">
    <div className="c1"></div>
    <div className="c2"></div>
    <div className="c3"></div>
    </div> }
    </div>
  )
}

export default App;