document.getElementById("search").addEventListener("click", async () => {
  const keyword = document.getElementById("keyword").value.trim();
  const resultsDiv = document.getElementById("results");

  if (!keyword) {
    alert("Please enter a keyword.");
    return;
  }

  resultsDiv.innerHTML = "Searching...";

  try {
    const response = await fetch(`http://localhost:3000/api/scrape?keyword=${encodeURIComponent(keyword)}`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();

    if (!data.length) {
      resultsDiv.innerHTML = "No results found.";
      return;
    }

    resultsDiv.innerHTML = "";
    data.forEach(product => {
      const div = document.createElement("div");
      div.className = "product";
      div.innerHTML = `
        <img src="${product.image || ''}" alt="Product image" />
        <div>
          <h3>${product.title}</h3>
          ${product.rating ? `<p>Rating: ${product.rating}</p>` : ''}
          ${product.reviews ? `<p>Reviews: ${product.reviews}</p>` : ''}
        </div>
      `;
      resultsDiv.appendChild(div);
    });
  } catch (error) {
    console.error(error);
    resultsDiv.innerHTML = "Error fetching data.";
  }
});