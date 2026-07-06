export default function UserCard({ userData, onSave }) {
  if (!userData) return null;

  return (
    <article className="user-card">
      <img
        className="user-card__avatar"
        src={userData.avatar_url}
        alt="avatar"
      />

      <div className="user-card__text-container">
        <h3 className="user-card__name">{userData.name || userData.login}</h3>

        <p className="user-card__bio">{userData.bio || "No bio available"}</p>

        <div className="user-card__spans">
          <span className="user-card__public">
            public repos: {userData.public_repos}
          </span>

          <span className="user-card__followers">
            followers: {userData.followers}
          </span>

          <span className="user-card__created">
            created at: {new Date(userData.created_at).toLocaleDateString()}
          </span>

          <span className="user-card__updated">
            updated at: {new Date(userData.updated_at).toLocaleDateString()}
          </span>
        </div>
      </div>

      <button
        className="user-card__save-btn btn btn-success"
        onClick={() => onSave(userData)}
      >
        Save
      </button>
    </article>
  );
}
