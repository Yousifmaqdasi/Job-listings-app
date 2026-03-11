


import { useEffect, useState, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { LocationDropDown, ContractTypeDropDown, IndustryDropDown } from "./FilterDropDown";
import { useJobFilters } from "../stores/jobStore";
import { X } from "lucide-react";
import { useThemeStore } from "../stores/themeStore";



const FilterSettings = () => {

  const location = useJobFilters((state) => state.location);
  const setLocation = useJobFilters((state) => state.setLocation);
  const contract = useJobFilters((state) => state.contract);
  const setContract = useJobFilters((state) => state.setContract);
  const category = useJobFilters((state) => state.category);
  const setCategory = useJobFilters((state) => state.setCategory);
  const darkMode = useThemeStore((state) => state.darkMode);


  const [openDropDown, setOpenDropDown] = useState<string>()


  const dropDownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!dropDownRef.current) return;

      if (!dropDownRef.current.contains(e.target as Node)) {
        setOpenDropDown("");
      }
    };
    document.addEventListener("mousedown", handler);

    return () => document.removeEventListener("mousedown", handler);
  }, []);



  return (
  
  <div>

    <div  className="filter-settings">
        
        <div ref={dropDownRef} className="filter-dropdown-container">
            <div onClick={() => setOpenDropDown(prev => prev === "location" ? "" : "location")} className="filter-item">Location <ChevronDown/></div>
            <div onClick={() => setOpenDropDown(prev => prev === "contract" ? "" : "contract")} className="filter-item">Contract Type <ChevronDown/></div>
            <div onClick={() => setOpenDropDown(prev => prev === "industry" ? "" : "industry")} className="filter-item">Industry <ChevronDown/></div>
            <div className="reset-filter">Reset</div>

            {openDropDown === "location" && <LocationDropDown />}
            {openDropDown === "contract" && <ContractTypeDropDown />}
            {openDropDown === "industry" && <IndustryDropDown />}
        </div>

        <div className="chosen-filters-div">
            
            {location && 
            <div className={`${darkMode ? "chosen-filter dark" : "chosen-filter light"}`}>
                {location} 
                <X onClick={() => setLocation("")} className="remove-filter"/>
            </div>}

            {contract && 
            <div className={`${darkMode ? "chosen-filter dark" : "chosen-filter light"}`} >
                {contract} 
                <X onClick={() => setContract("")} className="remove-filter"/>
            </div>}

            { category && 
            <div className={`${darkMode ? "chosen-filter dark" : "chosen-filter light"}`}>
                {category} 
                <X onClick={() => setCategory("")} className="remove-filter"/>
            </div>}
            
        </div>

    </div>
</div>
  
)
};

export default FilterSettings;
