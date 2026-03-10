


import { Fragment, useEffect, useState } from "react"
import { useJobStore } from "../stores/jobStore"
import { useJobCategoriesStore } from "../stores/jobStore"

import { useJobFilters } from "../stores/jobStore"



export const LocationDropDown = () => {

    const [locations, setLocations] = useState<string[]>([])

    const jobs = useJobStore(state => state.jobs)
    const setLocation = useJobFilters(state => state.setLocation)

    useEffect(() => {
        const jobLocations: string[] = []
        
        jobs?.forEach(job => {
            if(jobLocations.includes(job.location)) return
            jobLocations.push(job.location)
        })

        setLocations(jobLocations)
    }, [jobs])



    return(
        <div className="location-dropdown filter-dropdown">
            <ul>
                {locations.map(location => (
                    <Fragment key={location}>
                    <li onClick={() => setLocation(location)} >{location}</li>
                    <span className="dropdown-hr"></span>
                    </Fragment>
                ))}
            </ul>
        </div>
    )
}




export const ContractTypeDropDown = () => {

    const [contractType, setContractType] = useState<string[]>([])

    const jobs = useJobStore(state => state.jobs)
    const setContract = useJobFilters(state => state.setContract)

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
                    <Fragment key={contract}>
                    <li onClick={() => setContract(contract)}>{contract}</li>
                    <span className="dropdown-hr"></span>
                    </Fragment>

                ))}
            </ul>
        </div>
    )
}



export const IndustryDropDown = () => {

    const jobCategories = useJobCategoriesStore(state => state.jobCategories)
    const setCategory = useJobFilters(state => state.setCategory)

    return(
        <div className="industry-dropdown filter-dropdown">
            <ul>
                {jobCategories?.map(category => (
                    <Fragment key={category}>
                    <li onClick={() => setCategory(category)}>{category}</li>
                    <span className="dropdown-hr"></span>
                    </Fragment>

                ))}
            </ul>
        </div>
    )
}



