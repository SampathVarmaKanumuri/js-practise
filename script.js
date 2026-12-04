const greet = function () {
    document.getElementById("output1").innerHTML = "Hello";
};

document.getElementById("button1").addEventListener("click", greet);
const add = (a, b) => a + b;

document.getElementById("button2").addEventListener("click", () => {
    let result = add(10, 20);
    document.getElementById("output2").innerHTML = "Addition Result:" + result;
});

function display(name, callback) {
    callback(name);
}

document.getElementById("button3").addEventListener("click", () => {
    display("Varma", function (name) {
        document.getElementById("output3").innerHTML = "Hello" + name;
    });
});
