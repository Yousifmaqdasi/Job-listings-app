



const JobSearchBar = ({setSearchJob}: any) => {
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchJob(e.target.value);
    }

    return (
        <> 
            <div className="job-input">
                <input onChange={handleInputChange} type="text" placeholder="Enter job title or company name" />
            </div>
        </>
    )
}

export default JobSearchBar


