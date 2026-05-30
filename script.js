const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resizeBtn");

function createGrid(size) {

    container.innerHTML = "";

    const squareSize = 960 / size;

    for (let i = 0; i < size * size; i++) {

        const square = document.createElement("div");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener("mouseover", () => {
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);

square.style.backgroundColor =
`rgb(${r}, ${g}, ${b})`;
            
        });

        container.appendChild(square);
    }
}

resizeBtn.addEventListener("click", () => {

    let size = prompt("Enter grid size (1-100)");

    size = Number(size);

    if (size > 100 || size < 1) {
        alert("Enter a number between 1 and 100");
        return;
    }

    createGrid(size);
});

createGrid(16);
