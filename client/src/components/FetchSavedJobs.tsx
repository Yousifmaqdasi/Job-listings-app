



export const FetchSavedJobs = async () => {
    
    const token = localStorage.getItem("token");
    
    try {
        const response = await fetch(`http://localhost:3000/api/userjobs`, {
        headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
        throw new Error("Could not get job");
        }

        const data: {jobId: string}[] = await response.json()
        return data
    } 
    
    catch (error) {
        console.error(error);
    }};
