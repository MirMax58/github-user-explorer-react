export default function UserCard({ userData, onSave }) {
  console.log("рендериться", userData, onSave);
  if (!userData) return null;

  return (
    <article>
      <img src={userData.avatar_url} alt="avatar" />
      <div>
        <h3>{userData.name}</h3>
        <p>{userData.bio}</p>
        <span>public repos: {userData.public_repos}</span>
        <span>quantity of followers: {userData.followers}</span>
        <span>created at: {userData.created_at}</span>
        <span>updated at: {userData.updated_at}</span>
      </div>
      <button className="user-card__save-btn" onClick={() => onSave(userData)}>
        Save
      </button>
    </article>
  );
}
