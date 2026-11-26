// === ILAWU OFFICIAL CHANNELS ===
const ILAWU_WHATSAPP_NUMBER = "27817191798"; // Primary WhatsApp (+27 81 719 1798)
const NETCASH_EMANDATE_URL = "https://netcash.co.za"; // Paste your exact Netcash eMandate link here
const ILAWU_TIKTOK_URL = "https://tiktok.com";
const ILAWU_FACEBOOK_URL = "https://facebook.com";

document.getElementById("tiktokLink").href = ILAWU_TIKTOK_URL;
document.getElementById("facebookLink").href = ILAWU_FACEBOOK_URL;

// 1. Worker Voice Form -> Opens WhatsApp report directly to ILAWU
document.getElementById("voiceForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("vName").value.trim();
  const phone = document.getElementById("vPhone").value.trim();
  const workplace = document.getElementById("vWorkplace").value.trim();
  const issue = document.getElementById("vIssue").value.trim();

  const text =
    `*ILAWU WORKER VOICE REPORT*%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Phone:* ${encodeURIComponent(phone)}%0A` +
    `*Workplace:* ${encodeURIComponent(workplace)}%0A` +
    `*Issue:* ${encodeURIComponent(issue)}`;

  window.open(`https://wa.me{ILAWU_WHATSAPP_NUMBER}?text=${text}`, "_blank");
});

// 2. Join ILAWU Form -> Directs member to Netcash eMandate
document.getElementById("joinForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const mName = document.getElementById("mName").value.trim();
  const mEmployer = document.getElementById("mEmployer").value.trim();
  const mDebitDate = document.getElementById("mDebitDate").value;

  alert(
    `Thank you, ${mName}! Your ILAWU membership application (${mEmployer}) ` +
    `(debiting on the ${mDebitDate}) is ready. You will now be directed to Netcash to authorize your mandate.`
  );

  window.location.href = NETCASH_EMANDATE_URL;
});
