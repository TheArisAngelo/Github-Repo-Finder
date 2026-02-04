import React from "react";

function Repository({ repo }) {
  return (
    <div className="repository">
      <h2> {repo.name} </h2>
      <p> {repo.description} </p>
      <p>
        <strong> Stars: </strong> {repo.stargazers_count}
      </p>
      <p>
        <strong> Forks: </strong> {repo.forks_count}
      </p>
      <p>
        <strong> Open Issues: </strong> {repo.open_issues_count}
      </p>
      <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
        View on Github
      </a>
    </div>
  );
}

export default Repository;
