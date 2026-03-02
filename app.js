document.getElementById("loanForm").addEventListener("submit", function(e){
  e.preventDefault();

  // Example SwiftWallet payment request
  fetch("https://api.swiftwallet.com/pay", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer sw_a5d992172988e470ee08e3ac80a59e54f3841ffc9c61d4c28d5002bb"
    },
    body: JSON.stringify({
      amount: 100,
      phone: "2547XXXXXXXX",
      description: "Loan activation fee"
    })
  })
  .then(res => res.json())
  .then(data => {
    window.location.href = "success.html";
  })
  .catch(err => {
    alert("Payment failed");
  });
});