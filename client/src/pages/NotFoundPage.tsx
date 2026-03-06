


import { Link } from "react-router";
import notFoundSVG from '../assets/notFound.svg'


type Props = {
  isAuthenticated: boolean | null
}

const NotFoundPage = ({isAuthenticated}: Props) => {
  return (

    <div className="not-found-container">

      <div className="not-found-div">
        <img className="not-found-svg" src={notFoundSVG} alt="not found svg" />
        <div>Page Not Found</div>
        <div>The page you’re looking for doesn’t exist</div>
      </div>
      
      <Link to={isAuthenticated ? "/dashboard" : "/home"} className="return-home-link">Return home</Link>

    </div>
    
  );
};

export default NotFoundPage;
