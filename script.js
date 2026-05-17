// ===============================
// THEME TOGGLE
// ===============================

function toggleTheme() {
  document.body.classList.toggle("light");
}

// ===============================
// FETCH GITHUB DATA USING AJAX
// ===============================

async function fetchGitHubUser() {

  const username = document.getElementById("username").value.trim();
  const profileContainer = document.getElementById("profileContainer");
  const loader = document.getElementById("loader");
  const error = document.getElementById("error");

  profileContainer.innerHTML = "";
  error.innerHTML = "";

  if (username === "") {
    error.innerHTML = "Please enter a GitHub username.";
    return;
  }

  loader.style.display = "block";

  try {

    // AJAX REQUEST FOR USER
    const userResponse = await fetch(`https://api.github.com/users/${username}`);

    if (!userResponse.ok) {
      throw new Error("User not found");
    }

    const userData = await userResponse.json();

    // AJAX REQUEST FOR REPOSITORIES
    const repoResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);

    const repos = await repoResponse.json();

    loader.style.display = "none";

    displayProfile(userData, repos);

  }
  catch (err) {

    loader.style.display = "none";
    error.innerHTML = err.message;

  }

}

// ===============================
// DISPLAY PROFILE
// ===============================

function displayProfile(user, repos) {

  const profileContainer = document.getElementById("profileContainer");

  const repoHTML = repos.map(repo => `

        <div class="repo">

          <a href="${repo.html_url}" target="_blank">
            ${repo.name}
          </a>

          <p>${repo.description || "No description available."}</p>

          <div class="repo-meta">
            <span>⭐ ${repo.stargazers_count}</span>
            <span>🍴 ${repo.forks_count}</span>
            <span>💻 ${repo.language || "N/A"}</span>
          </div>

        </div>

      `).join("");

  profileContainer.innerHTML = `

        <div class="profile-card">

          <div class="profile-top">

            <img src="${user.avatar_url}" alt="${user.login}">

            <div class="profile-info">

              <h2>${user.name || user.login}</h2>

              <p>@${user.login}</p>

              <p>${user.bio || "No bio available."}</p>

              <p>📍 ${user.location || "Unknown"}</p>

            </div>

          </div>

          <div class="stats">

            <div class="stat-box">
              <h3>${user.followers}</h3>
              <p>Followers</p>
            </div>

            <div class="stat-box">
              <h3>${user.following}</h3>
              <p>Following</p>
            </div>

            <div class="stat-box">
              <h3>${user.public_repos}</h3>
              <p>Repositories</p>
            </div>

          </div>

          <div class="repo-section">

            <h3>Latest Repositories</h3>

            <div class="repo-list">
              ${repoHTML}
            </div>

          </div>

        </div>

      `;

}

// ===============================
// ENTER KEY SEARCH
// ===============================

document.getElementById("username").addEventListener("keypress", function (e) {

  if (e.key === "Enter") {
    fetchGitHubUser();
  }

});
