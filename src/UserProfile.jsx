// src/UserProfile.jsx

import { useState } from "react";
import Loader from "./components/Loader";
import ErrorView from "./components/ErrorView";
import ProfileCard from "./components/ProfileCard";

// Mock API
function fetchMockData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.5) {
        resolve({
          name: "Budi Santoso",
          email: "budi@email.com",
          role: "Frontend Developer",
        });
      } else {
        reject("Gagal mengambil data dari server.");
      }
    }, 2000);
  });
}

function UserProfile() {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const handleFetch = () => {
    setIsLoading(true);
    setError(null);

    fetchMockData()
      .then((result) => {
        setData(result);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err);
        setIsLoading(false);
      });
  };

  // Conditional Rendering
  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <ErrorView
        message={error}
        onRetry={handleFetch}
      />
    );
  }

  if (data) {
    return <ProfileCard data={data} />;
  }

  return (
    <div className="container">
      <h1>User Profile</h1>

      <button onClick={handleFetch}>
        Ambil Data User
      </button>
    </div>
  );
}

export default UserProfile;