// List of motivational quotes
const quotes = [
    "Safety belongs to everyone despite their gender.",
    "Safety is a everyone's fundamental right",
    "Luck runs out but safety is good for life",
    "Safety isn't expensive, it's priceless",
    "You are your own last line of defense in safety",
    "Courage is like a muscle. We strengthen it by use",
    "Life shrinks or expands in proportion to one's courage"
  ];
  
  
  function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  }
  
  
  document.getElementById('slogan').innerText = getRandomQuote();
  
  
 