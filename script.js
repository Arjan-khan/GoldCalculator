function calculate() {
    
    let price = Number(document.getElementById("goldprice").value);
    let weight = Number(document.getElementById("goldweight").value);
    let making = Number(document.getElementById("making").value);
    let gst = Number(document.getElementById("gst").value);

    if(price <= 0 || weight <= 0 || making < 0 || gst < 0){
        alert("Please enter valid values.");
        return;
    }

    let onegm = price / 10;
    let goldAmount = onegm * weight;
    let makingAmount = (goldAmount * making) / 100;
    let gstAmount = (goldAmount + makingAmount) * 0.03;
    let totalAmount = goldAmount + makingAmount + gstAmount;

    document.getElementById("Gold-amount").innerHTML =
    `Overall Gold Price = ₹${goldAmount.toFixed(2)}`;

    document.getElementById("making-amount").innerHTML =
    `Making Cost = ₹${makingAmount.toFixed(2)}`;

    document.getElementById("gst-amount").innerHTML =
    `GST Amount = ₹${gstAmount.toFixed(2)}`;

    document.getElementById("total-amount").innerHTML =
    `Payable Amount = ₹${totalAmount.toFixed(2)}`;
}

function clr(){

    document.getElementById("goldprice").value = "";
    document.getElementById("goldweight").value = "";
    document.getElementById("making").value = "";
    document.getElementById("gst").value = "";

    document.getElementById("Gold-amount").innerHTML =
    "Overall Gold Price = ₹0.00";

    document.getElementById("making-amount").innerHTML =
    "Making Cost = ₹0.00";

    document.getElementById("gst-amount").innerHTML =
    "GST Amount = ₹0.00";

    document.getElementById("total-amount").innerHTML =
    "Payable Amount = ₹0.00";
}