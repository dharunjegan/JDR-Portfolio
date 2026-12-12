const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

async function fetchJson(path, signal) {
  const response = await fetch(`${API_URL}${path}`, {
    signal,
    headers: { Accept: "application/json" }
  });

  if (!response.ok) {
    throw new Error(`Portfolio API returned ${response.status}`);
  }

  const payload = await response.json();
  return payload.data;
}

export async function fetchPortfolio(signal) {
  const [profile, projects, experience, skills, achievements] = await Promise.all([
    fetchJson("/profile", signal),
    fetchJson("/projects", signal),
    fetchJson("/experience", signal),
    fetchJson("/skills", signal),
    fetchJson("/achievements", signal)
  ]);

  return { profile, projects, experience, skills, achievements };
}

