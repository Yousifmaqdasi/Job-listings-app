



export const FetchSavedJobs = async () => {
    
    try {
        const response = await fetch(`http://localhost:3000/api/userjobs`, {
            method: "GET",
            credentials: "include"
        });

        if (!response.ok) {
        throw new Error("Could not get job");
        }

        const data: {jobId: string}[] = await response.json()
        if(data.length === 0) return
        return data
    } 
    
    catch (error) {
        console.error(error);
    }};
