const dogBtn = document.getElementById("dogBtn");
const dogImg = document.getElementById("dogImg");
const dogBtn10 = document.getElementById("dogBtn10");

dogBtn.addEventListener("click", async () => {
  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await response.json();
    dogImg.src = data.message; // Show random dog image
  } catch (error) {
    console.error("Error fetching data:", error);
    alert("Failed to load dog image!");
  }
});


const style = document.createElement("style");
style.innerHTML = `    
    #container {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        grid-template-rows: repeat(2, 1fr);
        gap: 20px;
        padding: 15px;
        margin-top: 20px;
        justify-items: center; 
    }

    .flip-card {
        background-color: transparent;
        width: 180px;
        height: 220px;
        perspective: 1000px;
    }

    .flip-card-inner {
        position: relative;
        width: 100%;
        height: 100%;
        transition: transform 0.6s;
        transform-style: preserve-3d;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
        border-radius: 10px;
    }

    .flip-card:hover .flip-card-inner {
        transform: rotateY(180deg);
    }
    
    .flip-card-front,
    .flip-card-back {
        position: absolute;
        width: 100%;
        height: 100%;
        backface-visibility: hidden;
        border-radius: 10px;
    }

    /* Front side — breed name */
    .flip-card-front {
        background-color: #333;
        color: white;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 18px;
        font-weight: bold;
        text-align: center;
        padding: 10px;
        line-height: 1.3;
    }
   
    .flip-card-back {
        transform: rotateY(180deg);
    }
    .flip-card-back img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 10px;
    }
`;
document.head.appendChild(style);

async function getRandomDog(count = 10) {
    let urls = [];
    try {
        for (let index = 0; index < count; index++) {
            const response = await fetch("https://dog.ceo/api/breeds/image/random");
            const data = await response.json();
            urls.push(data.message);
        }
    } catch (error) {
        console.error("Error fetching data:", error);
        alert("Failed to load dog images!");
    }
    return urls;
}

dogBtn10.addEventListener("click", async () => {
    const container = document.getElementById("container");
    container.innerHTML = ""; // Clear previous cards

    const arryRandomDog = await getRandomDog(10);

    arryRandomDog.forEach(url => {
        // Create flip card wrapper
        const flipCard = document.createElement("div");
        flipCard.classList.add("flip-card");

        // Inner container
        const flipCardInner = document.createElement("div");
        flipCardInner.classList.add("flip-card-inner");

        // Front side — dog breed name
        const flipCardFront = document.createElement("div");
        flipCardFront.classList.add("flip-card-front");
        const breedName = url.split("/")[4].replace("-", " ");
        flipCardFront.textContent = `🐶 ${breedName}`;

        // Back side — dog image
        const flipCardBack = document.createElement("div");
        flipCardBack.classList.add("flip-card-back");
        const img = document.createElement("img");
        img.src = url;
        img.alt = "Dog";
        flipCardBack.appendChild(img);

        // Combine all parts
        flipCardInner.appendChild(flipCardFront);
        flipCardInner.appendChild(flipCardBack);
        flipCard.appendChild(flipCardInner);

        // Add card to container
        container.appendChild(flipCard);
    });

    console.log("New flip cards loaded:", arryRandomDog);
});
