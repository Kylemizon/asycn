async function getRandomDog() {
  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await response.json();
    console.log("Random Dog Image URL:", data.message);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

getRandomDog();