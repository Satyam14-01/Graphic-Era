document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.tel.value.trim(),
      state: form.State.value.trim(),
      course: form.course.value.trim(),
      intake: form["year-intake"].value.trim(),
      consent: form.Consent.checked
    };
    if(!data.name || !data.email || !data.phone || !data.state || !data.course || !data.intake || !data.consent){
      alert("⚠️ Please fill in all required fields.");
      return;
    }
    try{
      const response = await fetch("https://eosjf4o8yd9cdjt.m.pipedream.net", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(data)
      });
      if(response.ok){
        alert("✅ Application submitted successfully!");
        form.reset();
      } else alert("❌ Something went wrong. Please try again.");
    }catch(err){
      console.error(err);
      alert("🚫 Network error. Please try again later.");
    }
  });

  const modal = document.getElementById("feesModal");
  const btn = document.getElementById("checkFeesBtn");
  const span = document.getElementsByClassName("close")[0];
  const feesContent = document.getElementById("feesContent");

  const courseFees = {
    "B.Tech":"₹15,00,000 - ₹20,00,000",
    "B.Sc":"₹100,000 - ₹1,80,000",
    "BBA":"₹90,000 - ₹1,60,000",
    "MBA":"₹18,50,000 - ₹20,50,000",
    "B.Pharma":"₹1,80,000 - ₹3,50,000"
  };

  btn.onclick = function(){
    feesContent.innerHTML = "";
    for(const [course, fee] of Object.entries(courseFees)){
      const p = document.createElement("p");
      p.textContent = `${course}: ${fee}`;
      feesContent.appendChild(p);
    }
    modal.style.display = "flex";
  }

  span.onclick = function(){ modal.style.display = "none"; }
  window.onclick = function(e){ if(e.target==modal){ modal.style.display="none"; } }
});
