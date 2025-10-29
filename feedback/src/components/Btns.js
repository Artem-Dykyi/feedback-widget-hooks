// import styled from "styled-components";
// const Box = styled.div`
//     display: flex;
//     gap: 25px;

//     justify-content: center;
// `
// const Btn = styled.button`
//   background-color: lightsalmon;
//     width: 250px;
//     height: 50px;
//     border-top-right-radius: 40px;

//     border-bottom-left-radius: 30px;
//     padding: 15px;
//     border-color: rgb(255, 45, 90);
//     color: red;
    

//     &:hover {
//         background-color: rgb(255, 231, 122);
//         border-top-left-radius: 30px;
//         border-bottom-right-radius: 30px;
//         color: green;
//     }
// `


// export function Btns ({onLeave}){
   

//     return (
//     <Box>
//         <Btn onClick={()=>onLeave("good")}>Good</Btn>
//         <Btn onClick={()=>onLeave("neutral")}>Neutral</Btn>
//         <Btn onClick={()=>onLeave("bad")}>Bad</Btn>
//     </Box>
        
//     )
// }


// ПІСЛЯ ВИКОРИСТАННЯ useContext


import styled from "styled-components";
import { useContext } from "react";
import { FeedbackContext } from "./FeedbackContext";

const Box = styled.div`
    display: flex;
    gap: 25px;

    justify-content: center;
`
const Btn = styled.button`
  background-color: lightsalmon;
    width: 250px;
    height: 50px;
    border-top-right-radius: 40px;

    border-bottom-left-radius: 30px;
    padding: 15px;
    border-color: rgb(255, 45, 90);
    color: red;
    

    &:hover {
        background-color: rgb(255, 231, 122);
        border-top-left-radius: 30px;
        border-bottom-right-radius: 30px;
        color: green;
    }
`
export function Btns() {
  const { addNum } = useContext(FeedbackContext);

  return (
    <Box>
      <Btn onClick={() => addNum("good")}>Good</Btn>
      <Btn onClick={() => addNum("neutral")}>Neutral</Btn>
      <Btn onClick={() => addNum("bad")}>Bad</Btn>
    </Box>
  );
}