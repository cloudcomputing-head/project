document.getElementById("btn").addEventListener("click", async () => {

    const name = document.getElementById("name").value;

    const response = await fetch("http://127.0.0.1:5000/greet", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name
        })
    });

    const data = await response.json();

    document.getElementById("result").innerText =
        data.message;
});
