

interface SearchBarProps {
    setSearchJob: React.Dispatch<React.SetStateAction<string>>
}


const JobSearchBar = ({setSearchJob}: SearchBarProps) => {
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchJob(e.target.value);
    }

    return (
        <> 
        <div className="job-search-title">
            <h1>Find Your Next Opportunity</h1>
            <p>Search thousands of jobs easily </p>
        </div>
        
        <div className="job-input">
            <input onChange={handleInputChange} type="text" placeholder="Enter job title or company name" />
        </div>
        </>
    )
}

export default JobSearchBar


