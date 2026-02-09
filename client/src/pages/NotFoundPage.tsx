

import { Ghost } from "lucide-react";
import { Link } from "react-router";

const NotFoundPage = () => {
  return (

    <div className="not-found-container">

      <div className="ghost-404">
        <Ghost className="ghost-icon"/>
        <div className="not-found-404">404</div>
        <div>Page Not Found</div>
        <div>The page you’re looking for doesn’t exist</div>
      </div>
      
      <Link to="/" className="return-home-link">Return home</Link>

    </div>
    
  );
};

export default NotFoundPage;
