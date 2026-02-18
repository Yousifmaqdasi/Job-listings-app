



import { useNavigate } from "react-router"
import { MoveLeft, MoveRight } from "lucide-react";


type PageProps = {
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>
}

const NextPrevPage = ({setCurrentPage}: PageProps) => {
  
  const navigate = useNavigate()
  
  const handleNextPageClick = () => {
    setCurrentPage(prev => {
      const newPage = prev + 1
      navigate(`/jobs?page=${newPage}`);
      return newPage
    })
  }

  const handlePreviousPageClick = () => {
    setCurrentPage(prev => {
      if(prev === 1) return 1
      const prevPage = prev - 1
      navigate(`/jobs?page=${prevPage}`);
      return prevPage
    })
  }


  return (
    <>
    <div className="prev-next-page-btns">
        <button className="page-btn" onClick={handlePreviousPageClick}><MoveLeft/> Previous page</button>
        <button className="page-btn" onClick={handleNextPageClick}>Next page <MoveRight/></button>
    </div>
    </>
  )
}

export default NextPrevPage