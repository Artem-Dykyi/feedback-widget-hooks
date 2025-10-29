// import { Title } from "./Title";
// import { Btns } from "./Btns";
// import { Statistics } from "./Statistics";
// import { useState } from "react";
// // import styled from "styled-components";


// // const BoxS = styled.div`
// //   background-color: rgb(255, 153, 122);
  
// // `


// export function Feedback(){
//   const [feedback, setFeedback] = useState({
//     good: 0,
//     neutral: 0,
//     bad: 0,
//   })

//   // const [good, setGOod] = useState(0)
//   // const [neutral, setNeutral] = useState(0)
//   // const [bad, setBad] = useState(0)

  
  

// const addNum = (type)=>{
//   setFeedback((prev)=>({
//     ...prev,[type]:prev[type]+1

//   }))
// }

//  const { good, neutral, bad } = feedback


// // const {good, neutral, bad } = feedback
// // export class Feedback extends Component {
// //   state = {
// //     good: 0,
// //     neutral: 0,
// //     bad: 0,
// //   };


// //   addNum = (type) => {
// //     this.setState((prevState) => {
// //       return {
// //         [type]: prevState[type] + 1,
// //       };
// //     });
// //   };

// //   render() {
// //     const { good, neutral, bad } = this.state;
//     return (
//       <div>
//         <Title />
//         <Btns onLeave={addNum} />
//         <Statistics 
//         good={good}
//         neutral={neutral}
//         bad={bad}/>
        
//       </div>
//     );
  
// }


// ПІСЛЯ ВИКОРИСТАННЯ useContext

import { Title } from "./Title";
import { Btns } from "./Btns";
import { Statistics } from "./Statistics";

export function Feedback() {
  return (
    <div>
      <Title />
      <Btns />
      <Statistics />
    </div>
  );
}