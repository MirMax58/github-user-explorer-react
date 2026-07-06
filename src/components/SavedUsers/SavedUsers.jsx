export default function SavedUsers({ savedUsers, onRemove }) {
  if (savedUsers.length === 0) return null;
  {
    return (
      <section>
        {savedUsers.map((user) => (
          <article key={user.id}>
            <img src={user.avatar_url} alt="avatar" />
            <div>
              <h3>{user.name}</h3>
              <p>{user.bio}</p>
              <span>public repos: {user.public_repos}</span>
              <span>quantity of followers: {user.followers}</span>
              <span>created at: {user.created_at}</span>
              <span>updated at: {user.updated_at}</span>
            </div>
            <button
              className="user-card__save-btn"
              onClick={() => onRemove(user.id)}
            >
              Remove
            </button>
          </article>
        ))}
      </section>
    );
  }
}
