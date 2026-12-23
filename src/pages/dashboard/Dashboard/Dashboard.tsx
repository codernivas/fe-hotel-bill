import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div>
      Dashboard <Link to="/users">User Details</Link>
      <Link to="/menu-details">Menu Details</Link>
    </div>
  );
};

export default Dashboard;
