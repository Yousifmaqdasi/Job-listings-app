



import type { Job } from "../types/JobType"
import { useEffect, useState } from "react"


type Props = {
    jobs?: Job[]
    jobCategories?: string[]
}


export const LocationDropDown = ({jobs}: Props) => {

    const [locations, setLocations] = useState<string[]>([])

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




export const ContractTypeDropDown = ({jobs}: Props) => {

    const [contractType, setContractType] = useState<string[]>([])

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



