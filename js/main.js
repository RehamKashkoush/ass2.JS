var quoteList = [
  "“Be yourself; everyone else is already taken.” ― Oscar Wilde",
  "“So many books, so little time.” ― Frank Zappa",
  "“A room without books is like a body without a soul.” ― Marcus Tullius Cicero",
  "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.” ― Albert Einstein",
  "“Be the change that you wish to see in the world.” ― Mahatma Gandhi",
  "“In three words I can sum up everything I've learned about life: it goes on.” ― Robert Frost",
  "",
];

var quoteText = document.getElementById("quote-text");
var quoteButton = document.getElementById("btnQuote");

function displayQuote() {
  var random = Math.floor(Math.random() * quoteList.length);

  var randomQuote = quoteList[random];

  quoteText.textContent = randomQuote;
}

displayQuote();
