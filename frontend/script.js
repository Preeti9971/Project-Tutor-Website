

// ===== Tutor Registration =====
function registerTutor() {
  const name = document.getElementById("tname").value.trim();
  const phone = document.getElementById("tphone").value.trim();
  const address = document.getElementById("taddress").value.trim();
  const city = document.getElementById("tcity").value.trim();
  const subject = document.getElementById("tsubject").value;
 
  const msg = document.getElementById("msg");
 
  if (!name || !phone || !city || !subject) {
    msg.innerText = "⚠️ Please fill name, phone, city & subject.";
    msg.className = "show error";
    return;
  }
 
  let tutors = JSON.parse(localStorage.getItem("tutors")) || [];
 
  let tutor = { name, phone, address, city, subject };
  tutors.push(tutor);
  localStorage.setItem("tutors", JSON.stringify(tutors));
 
  msg.innerText = "✅ Registered successfully! Students searching " + city + " for " + subject + " can now find you.";
  msg.className = "show success";
 
  // Clear the form for the next entry
  document.getElementById("tname").value = "";
  document.getElementById("tphone").value = "";
  document.getElementById("taddress").value = "";
  document.getElementById("tcity").value = "";
  document.getElementById("tsubject").value = "";
}
 
// ===== Student finds tutor =====
function findTutor() {
  const city = document.getElementById("scity").value.trim().toLowerCase();
  const subject = document.getElementById("ssubject").value.toLowerCase();
 
  const result = document.getElementById("result");
  const foundBadge = document.getElementById("foundBadge");
 
  if (!city || !subject) {
    result.innerHTML = `
      <div class="empty-state">
        <div class="emoji-badge">⚠️</div>
        <p>Please enter <strong>Preferred City for Tutor</strong> and select a <strong>Subject</strong> to search.</p>
      </div>`;
    if (foundBadge) foundBadge.innerText = "0 found";
    return;
  }
 
  let tutors = JSON.parse(localStorage.getItem("tutors")) || [];
 
  let found = tutors.filter(t =>
    t.city.toLowerCase() === city &&
    t.subject.toLowerCase() === subject
  );
 
  if (foundBadge) foundBadge.innerText = found.length + " found";
 
  if (found.length === 0) {
    result.innerHTML = `
      <div class="empty-state no-results">
        <div class="emoji-badge">❌</div>
        <p>No tutor found for this subject & city yet. Try a nearby city or a different subject.</p>
      </div>`;
  } else {
    let cardsHTML = '<div class="tutor-grid">';
    found.forEach(t => {
      const initial = t.name.trim().charAt(0).toUpperCase() || "T";
      cardsHTML += `
        <div class="tutor-card">
          <span class="tutor-avatar">${initial}</span>
          <div class="tutor-info">
            <strong>${t.name}</strong>
            <span class="tag-chip">📘 ${t.subject}</span>
            <span class="tutor-phone">📞 ${t.phone}</span>
            <span class="tutor-city">📍 ${t.city}</span>
          </div>
        </div>
      `;
    });
    cardsHTML += '</div>';
    result.innerHTML = cardsHTML;
  }
}






