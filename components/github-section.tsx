import { github } from "@/lib/github";
import { site } from "@/lib/site";
import { Skyline } from "./skyline";

export function GithubSection() {
  return (
    <div className="git" id="github">
      <div className="wrap">
        <div className="top">
          <div>
            <h2 className="h2">See how I work on GitHub</h2>
            <p>
              {github.total} contributions in the last year, across personal products and team
              repositories. About a third of that activity is pull requests and code review.
            </p>
          </div>
          <a className="btn white" href={site.github}>Open my GitHub</a>
        </div>
        <Skyline />
        <ul className="repos">
          {github.featured.map((repo) => (
            <li key={repo.name}>
              <a href={`${site.github}/${repo.name}`}>
                <b>{repo.name}</b>
                <span>{repo.language}</span>
                <p>{repo.text}</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="src">{github.repositories} public repositories. Figures from {github.updated}.</p>
      </div>
    </div>
  );
}
