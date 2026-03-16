const gameContainer = document.querySelector(".container");
const userResult = document.querySelector(".user_result img");
const botResult = document.querySelector(".bot_result img");
const result = document.querySelector(".result");
const optionImages = document.querySelectorAll(".option_image");

// Проверка на существование элементов
if (!gameContainer || !userResult || !botResult || !result || optionImages.length === 0) {
    console.error("Не найдены необходимые элементы DOM. Проверьте HTML.");
}

// Define possible images and outcomes
const botImages = ["../../assets/images/rock.png", "../../assets/images/paper.png", "../../assets/images/scissors.png"];  // Исправлено: без папки images, предполагаем файлы в корне
const outcomes = {
    RR: "Draw",
    RP: "Bot",
    RS: "You",
    PP: "Draw",
    PR: "You",
    PS: "Bot",
    SS: "Draw",
    SR: "Bot",
    SP: "You"
};

// Event handler for image click
function handleOptionClick(event) {
    const clickedImage = event.currentTarget;
    const clickedIndex = Array.from(optionImages).indexOf(clickedImage);

    // Reset results and display "Wait..."
    userResult.src = botResult.src = "../../assets/images/rock.png";  // Исправлено: без папки images
    result.textContent = "Wait...";

    // Activate clicked image and deactivate others
    optionImages.forEach((image, index) => {
        image.classList.toggle("active", index === clickedIndex);
    });

    gameContainer.classList.add("start");

    setTimeout(() => {
        gameContainer.classList.remove("start");

        // Set user and bot images
        const userImageSrc = clickedImage.querySelector("img").src;
        userResult.src = userImageSrc;
        const randomNumber = Math.floor(Math.random() * botImages.length);
        const botImageSrc = botImages[randomNumber];
        botResult.src = botImageSrc;

        // Determine the result
        const userValue = ["R", "P", "S"][clickedIndex];
        const botValue = ["R", "P", "S"][randomNumber];
        const outcomeKey = userValue + botValue;
        const outcome = outcomes[outcomeKey] || "Unknown";

        // Display the result (исправлено: упрощённая логика)
        if (outcome === "Draw") {
            result.textContent = "Match Draw";
        } else {
            result.textContent = `${outcome} Won!`;
        }
    }, 2500);
}

// Attach event listeners to option images
optionImages.forEach(image => {
    image.addEventListener("click", handleOptionClick);
});