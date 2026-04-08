for(let i = 0; i < 200; i++){
    let star = document.createElement("div");
    star.classList.add("star");
    star.style.cssText = `position:absolute; top: ${Math.random() * 100}vh; left: ${Math.random() * 100}vw;  animation: stars ${Math.random()}s`;
    document.body.appendChild(star);
}