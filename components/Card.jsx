import Llm from "./shared/Llm"
const Card=({item})=>{
    return (
        <Llm reverse={true}>
            <div className="some">
               <h1 key={item.id}>{item.text}</h1>
            </div>
            </Llm>
       
    )
}
export default Card