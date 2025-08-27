document.addEventListener("DOMContentLoaded", () => {
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");
    function getRandomColor() {
        let color = "#";
        const chars = "0123456789ABCDEF";
        for (let i = 0; i < 6; i++) {
            const randomIndex = Math.floor(Math.random() * chars.length);
            color += chars[randomIndex];
        }
        return color;}
    changeColorBtn.onclick = () => {
        colorBox.style.backgroundColor = getRandomColor();
    };
});