const items = [
  { id: 1, name: "Inception", genre: ["Sci-Fi", "Thriller"] },
  { id: 2, name: "The Matrix", genre: ["Sci-Fi", "Action"] },
  { id: 3, name: "Interstellar", genre: ["Sci-Fi", "Drama"] },
  { id: 4, name: "The Notebook", genre: ["Romance", "Drama"] },
  { id: 5, name: "John Wick", genre: ["Action", "Thriller"] }
];

const recommendBtn = document.getElementById('recommendBtn');
const preferencesSelect = document.getElementById('preferences');
const recommendationsList = document.getElementById('recommendationsList');

recommendBtn.addEventListener('click', () => {
  const selectedOptions = Array.from(preferencesSelect.selectedOptions).map(o => o.value);
  recommendationsList.innerHTML = ''; // Clear previous results

  if (selectedOptions.length === 0) {
    recommendationsList.innerHTML = '<li>Please select at least one genre.</li>';
    return;
  }

  const recommendedItems = items.filter(item =>
    item.genre.some(genre => selectedOptions.includes(genre))
  );

  if (recommendedItems.length === 0) {
    recommendationsList.innerHTML = '<li>No recommendations available for selected genres.</li>';
  } else {
    recommendedItems.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.name} (${item.genre.join(', ')})`;
      recommendationsList.appendChild(li);
    });
  }
});
