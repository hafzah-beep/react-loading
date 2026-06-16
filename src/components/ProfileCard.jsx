// src/components/ProfileCard.jsx

function ProfileCard({ data }) {
  return (
    <div className="profile-card">
      <h2>{data.name}</h2>
      <p>Email: {data.email}</p>
      <p>Role: {data.role}</p>
    </div>
  );
}

export default ProfileCard;