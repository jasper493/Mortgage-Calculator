const demo = document.getElementById("demo");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

console.log(demo)
console.log(btn)
console.log(result)

btn.onclick = () => {
    const res = demo.value
    result.innerText = res 
    result.style.background = "brown";
    result .style.borderRadius = "10px";
    result .style.width = "300px";
    result .style.height = "50px";
}