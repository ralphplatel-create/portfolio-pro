export async function fetchRepos(username) {
  const response = await fetch(`https://api.github.com/users/${username}/repos`);
  if (!response.ok) {
    throw new Error("Erreur lors de la récupération des dépôts");
  }
  return response.json();
}