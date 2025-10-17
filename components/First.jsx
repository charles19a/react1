import Llm from "./shared/Llm"
const Headers=()=>{
    return(
        <>
        <Llm reverse={true}>
        <div className="top">
            <li>home</li>
            <li>about</li>
            <li>explore</li>
        </div>
        </Llm>
        </>
    )
}
export default Headers