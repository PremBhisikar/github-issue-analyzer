import axios from "axios";

export async function fetchIssues(repo) {
  const url = `https://api.github.com/repos/${repo}/issues?state=open`;

  const response = await axios.get(url, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: process.env.GITHUB_TOKEN
        ? `Bearer ${process.env.GITHUB_TOKEN}`
        : undefined,
    },
  });

  return response.data.map(issue => ({
    id: issue.id,
    title: issue.title,
    body: issue.body,
    html_url: issue.html_url,
    created_at: issue.created_at,
  }));
}
