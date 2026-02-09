import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// TODO: Replace these with real imports or an API call
import ResourceList from "../components/ResourceList";
import { Resources } from "../data/resources"; // e.g., export const Resources = [...]

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resourceError, setResourceError] = useState(null);

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
    }
  }, [user, navigate]);

  // Load resources (mocked as a timeout here)
  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        // Simulate async
        await new Promise((res) => setTimeout(res, 1000));
        if (!isMounted) return;

        // Replace with: const data = await api.get('/resources');
        setResources(Resources || []);
      } catch (err) {
        console.error(err);
        setResourceError("Failed to load resources.");
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  // Guard against rendering before auth known
  if (!user) {
    return <h3>Redirecting to login…</h3>;
  }

  return (
    <>
      <h2>Dashboard</h2>
      <p>
        Logged in as: <b>{user.role}</b>
      </p>

      <button onClick={handleLogout}>Logout</button>
      <hr />

      <h3>Resources</h3>

      {loading && <h4>Loading resources…</h4>}
      {!loading && resourceError && (
        <p style={{ color: "red" }}>{resourceError}</p>
      )}
      {!loading && !resourceError && resources.length === 0 && (
        <p>No resources available.</p>
      )}
      {!loading && !resourceError && resources.length > 0 && (
        <ResourceList resources={resources} userRole={user.role} />
      )}
    </>
  );
}

export default Dashboard;
