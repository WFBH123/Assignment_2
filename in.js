const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const resultsDiv = document.getElementById('results');


async function searchUniversity() {
  const query = searchInput.value.trim();

  if (!query) {
    resultsDiv.innerHTML = "<p class='no-results'>Please enter a university name.</p>";
    return;
  }

  resultsDiv.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(`http://universities.hipolabs.com/search?name=${query}`);
    const data = await response.json();

    if (data.length === 0) {
      resultsDiv.innerHTML = "<p class='no-results'>No universities found.</p>";
      return;
    }

    resultsDiv.innerHTML = data.map(uni => `
      <div class="card">
        <h3>${uni.name}</h3>
        <p><strong>Country:</strong> ${uni.country}</p>
        <p><a href="${uni.web_pages[0]}" target="_blank">Visit Website</a></p>
      </div>
    `).join('');
  } catch (error) {
    resultsDiv.innerHTML = "<p class='no-results'>Error fetching data. Please try again.</p>";
    console.error(error);
  }
}


searchBtn.addEventListener('click', searchUniversity);


searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') searchUniversity();
});
