const Course=(props)=>
{
    const {course}=props
    return(
        <>
        <div>
            {course.map((n)=>(
                <li>{n}</li>
           )) }

        </div>
        
        </>
    )
}
export default Course