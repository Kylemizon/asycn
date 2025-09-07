fetch("https://dog.ceo/api/breeds/image/random")
  .then(response => response.json())
  .then(data => {
    console.log("Random Dog Image URL:", data.message);
  })
  .catch(error => {
    console.error("Error fetching data:", error);
  });