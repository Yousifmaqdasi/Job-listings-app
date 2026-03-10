


import { useEffect, useState } from "react"
import { useJobStore } from "../stores/jobStore"


type Props = {
    jobCategories?: string[]
}


export const LocationDropDown = () => {

    const [locations, setLocations] = useState<string[]>([])

    const jobs = useJobStore(state => state.jobs)

    useEffect(() => {
        const jobLocations: string[] = []
        
        jobs?.forEach(job => {
            if(jobLocations.includes(job.location)) return
            jobLocations.push(job.location)
        })

        setLocations(jobLocations)
    }, [jobs])

    console.log(locations)

    return(
        <div className="location-dropdown filter-dropdown">
            <ul>
                {locations.map(location => (
                    <>
                        <li key={location}>{location}</li>
                        <hr className="dropdown-hr" />
                    </>
                ))}
            </ul>
        </div>
    )
}




export const ContractTypeDropDown = () => {

    const [contractType, setContractType] = useState<string[]>([])

    const jobs = useJobStore(state => state.jobs)

    useEffect(() => {
        const jobContractType: string[] = []
        
        jobs?.forEach(job => {
            job.job_types.forEach(jobType => {
                if (jobContractType.includes(jobType)) return
                jobContractType.push(jobType)
            })
        })

        setContractType(jobContractType)
    }, [jobs])

    return(
        <div className="contract-dropdown filter-dropdown">
            <ul>
                {contractType.map(contract => (
                    <>
                        <li key={contract}>{contract}</li>
                        <hr className="dropdown-hr" />
                    </>
                ))}
            </ul>
        </div>
    )
}



export const IndustryDropDown = ({jobCategories}: Props) => {

    return(
        <div className="industry-dropdown filter-dropdown">
            <ul>
                {jobCategories?.map(category => (
                    <>
                        <li key={category}>{category}</li>
                        <hr className="dropdown-hr" />
                    </>
                ))}
            </ul>
        </div>
    )
}



