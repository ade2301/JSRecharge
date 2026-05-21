const network = document.getElementById('gen-network').value;
const amount = document.getElementById('gen-amount').value;
let pins = []

function generate() {
    const network = document.getElementById('gen-network').value;
    const amount = document.getElementById('gen-amount').value;
    const uiBal = document.getElementById('uiBal');
    let balance = 12400;
    if (network == "" || amount == "") {
        alert("Please fill out all fields")
        return;
    }
    if (balance < amount) {
        alert("Insufficient balance to generate this card");
        return;
    }
    document.getElementById('generateBtn').disabled = true;
    confirm("Are you sure you want to generate this card?") ? alert("Card generated successfully") : alert("Card generation cancelled");
    newBalance = balance - amount;
    uiBal.textContent = `₦${newBalance}`;



    let cardNumber = Math.floor(Math.random() * 9999999999) + 1000000000;
    cardNumber = cardNumber.toString();

    let cardInit;
    switch (network) {
        case "MTN":
            cardInit = "*555*";
            break;
        case "GLO":
            cardInit = "*222*";
            break;
        case "Airtel":
            cardInit = "*126*";
            break;
        case "9mobile":
            cardInit = "*333*";
            break;
        default:
            alert("Invalid network");
            return;
    }
    alert(`Generated card: ${cardInit}${cardNumber}# for ${amount} Naira`);
    let generatedCode = `${cardInit}${cardNumber}#`;
    document.getElementById('gen-code').value = `${cardInit}${cardNumber}#`;
    document.getElementById('generateBtn').innerText = "Generated";

    let generatedPin = {
        network: network,
        amount: amount,
        status: "unused",
        date: new Date().toLocaleString(),
        code: generatedCode,
    };
    pins.push(generatedPin);
    console.log(pins);

}
function getNetworkLogo(network) {
    switch (network) {
        case "MTN":
            return "bg-warning text-dark";
        case "GLO":
            return "bg-success";
        case "Airtel":
            return "bg-danger";
        case "9mobile":
            return "bg-info text-dark";
    }
}

function getStatusBadge(status) {
    switch (status) {
        case "unused":
            return "bg-secondary";
        case "used":
            return "bg-info text-dark";
    }
}

function savePin() {
    const tableBody = document.getElementById('pinsTableBody');
    tableBody.innerHTML = "";
    if (pins.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-muted py-4">
                    No pins generated yet
                </td>
            </tr>
        `;
        return;
    }
    pins.forEach((pin, index) => {
        const row = `
        <tr>
            <td>${String(index + 1)}</td>
            <td><span class="badge ${getNetworkLogo(pin.network)}">${pin.network}</span></td>
            <td>₦${pin.amount}</td>
            <td>${pin.code}</td>
            <td><span class="badge ${getStatusBadge(pin.status)}">${pin.status}</span></td>
            <td class="text-muted">${pin.date}</td>
            <td><button class="btn btn-sm btn-outline-secondary"  onclick="deleteItem(${index})">Delete</button></td>
        </tr>
        `
        tableBody.innerHTML += row;
    });


    document.getElementById("gen-amount").value = "";
    document.getElementById("gen-code").value = "";
    document.getElementById("gen-network").value = "GLO";
    document.getElementById('generateBtn').disabled = false;
    document.getElementById('generateBtn').innerText = "Generate";


}

function rechargePin() {
    const rechargeNetwork = document.getElementById('recharge-network').value;
    const rechargePinInput = document.getElementById('recharge-pin');
    const enteredPin = rechargePinInput.value.trim();

    if (enteredPin === "") {
        alert("Please enter a recharge pin");
        return;
    }

    const matchedPin = pins.find((pin) => pin.code === enteredPin);

    if (!matchedPin) {
        alert("This recharge pin was not found");
        return;
    }

    if (matchedPin.network !== rechargeNetwork) {
        alert("The selected network does not match this pin");
        return;
    }

    if (matchedPin.status === "used") {
        alert("This pin has already been used");
        return;
    }

    if (!confirm(`Recharge ${rechargeNetwork} with ${matchedPin.amount} Naira?`)) {
        alert("Recharge cancelled");
        return;
    }

    matchedPin.status = "used";
    rechargePinInput.value = "";
    alert(`Recharge successful: ${rechargeNetwork} topped up with ${matchedPin.amount} Naira`);
    savePin();
}
const deleteItem = (index) => {
    confirm("Are you sure you want to delete this item?") ? pins.splice(index, 1) : alert("Deletion cancelled");
    savePin();
}



