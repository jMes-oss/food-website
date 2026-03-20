document.getElementById("orderForm")?.addEventListener("submit", async function(e){
    e.preventDefault();
    const name = document.getElementById("name").value;
    const food = document.getElementById("food").value;
    // For demo purposes, redirect to WhatsApp with prefilled message
    const whatsappNumber = "2348000000000";
    const message = `Hello, my name is ${name}. I want to order: ${food}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
});