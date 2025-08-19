import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function User() {
  const { id } = useParams(); 
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container mt-5">Loading...</div>;

  if (!user.id) return <div className="container mt-5">User not found</div>;

  return (
    <div className="container mt-5">
      <h1>User Info</h1>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
    </div>
  );
}
export default User;
