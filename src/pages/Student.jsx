export default function Student(){

    const handleEvent=(e)=>{
        e.preventDefault()
    }
    const handleSubmit=()=>{

    }
    return(
        <>
        <div className="h5 text-center fw-bold">Student form</div>
        <form onSubmit={handleEvent}>
            <div className="d-flex flex-column gap-3">
                <div className="d-flex gap-2">
                    <label htmlFor="Name">Enter Student Name</label>
                    <input className="text" id="Name" placeholder="enter student name"></input>
                </div>

                <div className="d-flex gap-2" >
                    <label htmlFor="Age">Enter student Age</label>
                    <input className="text" id="Age" placeholder="enter student age"></input>
                </div>

                <div className="d-flex gap-2">
                    <label htmlFor="City">Enter Student City</label>
                    <input className="text" id="City" placeholder="enter student city"></input>
                </div>

            </div>

            <div className="btn btn-primary" onSubmit={handleSubmit}>Submit</div>
            
        </form>
        </>
    )
}