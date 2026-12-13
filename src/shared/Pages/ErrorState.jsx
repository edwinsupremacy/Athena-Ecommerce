import { TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
const ErrorState = ({ title = "Something went wrong", message }) => (
  <div className="ui-error" role="alert">
    <TriangleAlert size={34} /><h2>{title}</h2><p>{message}</p>
    <button type="button" onClick={() => window.location.reload()}>Try again</button> <Link to="/">Back to shop</Link>
  </div>
);
export default ErrorState;