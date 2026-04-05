const feed = [
  {
    time: "00:04",
    title: "Whale sweep detected",
    body: "A dormant wallet rotated capital into a meme basket with suspicious confidence. Volatility likely to spike before the next candle closes.",
  },
  {
    time: "00:11",
    title: "Liquidity pocket opened",
    body: "Small-cap bids stacked under support. The tape looks friendly, but the exit doors are still painted on the floor.",
  },
  {
    time: "00:19",
    title: "Rug probability elevated",
    body: "The AI dealer sees thin depth, aggressive leverage, and a crowd that thinks risk management is a personality trait.",
  },
  {
    time: "00:27",
    title: "Momentum reset",
    body: "Wallet flow cooled off without losing structure. If the casino keeps paying, the house will start watching the exits.",
  },
];

const dealerNotes = [
  "The table is hot, but the chips are borrowed. Treat every breakout like a magician's trick until volume proves otherwise.",
  "This feed likes to flirt with euphoria. If wallets are sprinting and liquidity is limping, the next move is probably a trap.",
  "The signal is loud, the edge is thin, and the crowd is overconfident. That combination usually ends with someone paying for the lights.",
];

function renderFeed() {
  const feedEl = document.getElementById("signalFeed");
  feedEl.innerHTML = feed
    .map(
      (item, index) => `
        <article class="signal">
          <div class="signal-top">
            <span>#${String(index + 1).padStart(2, "0")}</span>
            <span>${item.time} UTC</span>
          </div>
          <strong>${item.title}</strong>
          <p>${item.body}</p>
        </article>`
    )
    .join("");
}

function setMeter(id, value) {
  document.getElementById(id).textContent = `${value}%`;
  document.getElementById(`${id.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}Bar`).style.width = `${value}%`;
}

function rotateDealerNote() {
  document.getElementById("dealerNote").textContent =
    dealerNotes[Math.floor(Math.random() * dealerNotes.length)];
}

renderFeed();
setMeter("whaleInflow", 84);
setMeter("convictionHeat", 71);
document.getElementById("tradesTracked").textContent = "128";
document.getElementById("profitableWallets").textContent = "37";
document.getElementById("rugAlerts").textContent = "9";
document.getElementById("noiseIndex").textContent = "93";
rotateDealerNote();
setInterval(rotateDealerNote, 5000);
