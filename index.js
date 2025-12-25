const getScheme = (hex, scheme) => {
    fetch(
        `https://www.thecolorapi.com/scheme?hex=${hex}&mode=${scheme}&count=5`
    )
        .then((response) => response.json())
        .then((data) => {
            colors = data.colors;
            hexcodes = colors.map((color) => color.hex.value);
            console.log(hexcodes);
            hexcodes.forEach((hexcode, index) => {
                document.getElementById(
                    `color_${index + 1}`
                ).style.backgroundColor = hexcode;
                document.getElementById(`color_${index + 1}_text`).textContent =
                    hexcode;
            });
        });
};

document.addEventListener("DOMContentLoaded", (e) => {
    e.preventDefault();
    getScheme("f55a5a", "monochrome");
    document.getElementById("submit").addEventListener("click", (e) => {
        e.preventDefault();
        const hex = document.getElementById("color-picker").value.slice(1);
        const scheme = document.getElementById("color-scheme").value;
        console.log(hex, scheme);
        getScheme(hex, scheme);
    });
});
