
import Llm from "./shared/Llm";
import { MdDelete } from "react-icons/md";
const Fedback = ({ fedback }) => {
  console.log(fedback); // log the data, not the component

  if (fedback.length === 0) {
    return <p>No Feedback</p>;
  }

  return (
    <>
      <div className="some">
        
       <div className="ssec">
          
    
        </div>
               <div>
           <button className="newb"><MdDelete /></button>
       </div>
      </div>
    </>
  );
};

export default Fedback;
