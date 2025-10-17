const Llm=({children,reverse})=>{

    return(
        <>
        <div className={`top${reverse?"reverse":null}`}>
            {children}

        </div>
        
        </>
    )
}
export default Llm