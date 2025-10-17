const Welcome=(props)=>{
const {name,age,course,BgColor,textcolor}=props

    return(
       <>
       <div style={{
        backgroundColor:BgColor,
        color:textcolor

       }}
       >
        hii i am  {name} and my age is{age} and i have completed {course}</div>
       
       </>
    )
}
export default Welcome