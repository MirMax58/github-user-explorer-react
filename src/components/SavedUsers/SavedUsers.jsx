export default function SavedUsers({ savedUsers, onRemove }) {
  return (
    <section className="saved-section">
      {savedUsers.length > 0 && (
        <h2 className="saved-section__title">Saved Users</h2>
      )}
      {savedUsers.length === 0 ? (
        <p className="saved-section__empty">No saved users</p>
      ) : (
        savedUsers.map((user) => (
          <article key={user.id} className="saved-card">
            <img src={user.avatar_url} alt="avatar" />
            <div className="saved-card__content">
              <h3>{user.name || user.login}</h3>
              <p>{user.bio || "No bio"}</p>
              <div className="saved-card__spans">
                <span className="saved-section__public">
                  public repos: {user.public_repos}
                </span>

                <span className="saved-card__followers">
                  followers: {user.followers}
                </span>

                <span className="saved-card__created">
                  created at: {new Date(user.created_at).toLocaleDateString()}
                </span>

                <span className="saved-card__updated">
                  updated at: {new Date(user.updated_at).toLocaleDateString()}
                </span>
              </div>
            </div>
            <button
              className="saved-card__remove-btn"
              onClick={() => onRemove(user.id)}
            >
              Remove
            </button>
          </article>
        ))
      )}
    </section>
  );
}
