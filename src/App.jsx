import { useState } from 'react'
import './index.css';
import './App.css'
import {useEffect} from "react";

export default function  App() {
    const[time,setTime] = useState(25*60)
    const[isRunning, setIsRunning] = useState(false)
    useEffect(() => {
        let interval = null;
        if (time===0){
            const audio = new Audio('public/Alarm clock sound.mp3');
            audio.play().then()
        }
        if (isRunning) {
            document.body.classList.add('isRunning');
        } else {
            document.body.classList.remove('isRunning');
        }

        if (isRunning && time > 0) {
            interval = setInterval(() => {
                setTime(prevTime => prevTime - 1);
            }, 1000);
        }

        // cleanup (important!)
        return () => clearInterval(interval);
    }, [isRunning, time]);
  return (
      <div className={`main ${isRunning ? 'isRunning' : ''}`}>
          <h1>Pomodoro Timer</h1>
          {
                !isRunning ? <button className="start-btn" onClick={() => setIsRunning(true)}>Start</button>:<button className="stop-btn" onClick={() => setIsRunning(false)}>Pause</button>
          }
          <div className="input-container">
              <label htmlFor="timeInput">Set Time (minutes): </label>
              <input
                  id="timeInput"
                  type="number"
                  onChange={(e) => setTime(e.target.value * 60)}
              />
          </div>

        <div className="button-container">
                <button className="reset-btn" onClick={() => { setTime(25*60); setIsRunning(false); }}>Reset</button>
            </div>

          <div className="timer-display">{Math.floor(time / 60)}:{time % 60 < 10 ? `0${time % 60}` : time % 60}</div></div>

  )
}





