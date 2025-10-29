// import { Title } from "./Title";
// import { Btns } from "./Btns";
// import { Statistics } from "./Statistics";
import { createContext, useState } from "react";
// import styled from "styled-components";


// const BoxS = styled.div`
//   background-color: rgb(255, 153, 122);
  
// `


export const FeedbackContext = createContext();

export function FeedbackProvider({children}){
  const [feedback, setFeedback] = useState({
    good: 0,
    neutral: 0,
    bad: 0,
  })

  // const [good, setGOod] = useState(0)
  // const [neutral, setNeutral] = useState(0)
  // const [bad, setBad] = useState(0)

const addNum = (type)=>{
  setFeedback((prev)=>({
    ...prev,[type]:prev[type]+1

  }))
}

//  const { good, neutral, bad } = feedback


// const {good, neutral, bad } = feedback
// export class Feedback extends Component {
//   state = {
//     good: 0,
//     neutral: 0,
//     bad: 0,
//   };


//   addNum = (type) => {
//     this.setState((prevState) => {
//       return {
//         [type]: prevState[type] + 1,
//       };
//     });
//   };

//   render() {
//     const { good, neutral, bad } = this.state;
    // return (
    //   <div>
    //     <Title />
    //     <Btns onLeave={addNum} />
    //     <Statistics 
    //     good={good}
    //     neutral={neutral}
    //     bad={bad}/>
        
    //   </div>
    // );

    return (
    <FeedbackContext.Provider value={{ feedback, addNum }}>
      {children}
    </FeedbackContext.Provider>
  );
  
}



// як було без конексту та з контекстом