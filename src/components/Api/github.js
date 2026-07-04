export async function fetchUser(username) {
  const response = await fetch(`https://api.github.com/users/${username}`); //метадані

  if (!response.ok) {
    throw new Error(`User not found: ${response.status}`);
  }

  const data = await response.json();
  return data; // дані
}
