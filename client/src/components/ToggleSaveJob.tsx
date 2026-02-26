



import type { Job } from "../types/JobType"


type JobProps = {
    job: Job;
    setIsLiked?: React.Dispatch<React.SetStateAction<boolean>>;
}



export const handleSaveJob = async ({job, setIsLiked}: JobProps) => {
    
    const token = localStorage.getItem('token')
    const jobId = job.slug
    
    try {
        const response = await fetch('http://localhost:3000/api/userjobs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({jobId})
        })

        if(!response.ok) {
            throw new Error('Could not save job')
        }

        const data = await response.json()
        setIsLiked?.(prev => !prev)
        console.log(data)
    } 
    
    catch (error) {
        console.error(error)
    }
}



export const handleRemoveSavedJob = async ({job, setIsLiked}: JobProps) => {
    
    const token = localStorage.getItem('token')
    const jobId = job.slug
    
    try {
        const response = await fetch(`http://localhost:3000/api/userjobs/${jobId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        })

        if(!response.ok) {
            throw new Error('Could not save job')
        }

        const data = await response.json()
        setIsLiked?.(prev => !prev)
        console.log(data)
    } 
    
    catch (error) {
        console.error(error)
    }
}



export const toggleSavedJob = async (isLiked: boolean, {job, setIsLiked}: JobProps) => {

    isLiked ? 
    await handleRemoveSavedJob({job, setIsLiked}) :
    await handleSaveJob({job, setIsLiked})
     
};













