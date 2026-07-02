var getQuote = [
  {
    Qoute: "“Be yourself; everyone else is already taken.”",
    author: "― Oscar Wilde",
  },
  {
    Qoute:
      "“I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.”",
    author: "― Marilyn Monroe",
  },
  {
    Qoute: "“So many books, so little time.”",
    author: "― Frank Zappa",
  },
  {
    Qoute:
      "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
    author: "― Albert Einstein",
  },
  {
    Qoute: "“A room without books is like a body without a soul.”",
    author: "― Marcus Tullius Cicero",
  },
  {
    Qoute:
      "“Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”",
    author: "― Bernard M. Baruch",
  },
  {
    Qoute:
      "“You know you're in love when you can't fall asleep because reality is finally better than your dreams.”",
    author: "― Dr. Seuss",
  },
  {
    Qoute: "“You only live once, but if you do it right, once is enough.”",
    author: "― Mae West",
  },
  {
    Qoute: " “Be the change that you wish to see in the world.”",
    author: "― Mahatma Gandhi",
  },
  {
    Qoute:
      "“In three words I can sum up everything I've learned about life: it goes on.”",
    author: "― Robert Frost",
  },
];
function generateQuote(){
  var random = Number.parseInt(Math.random() * getQuote.length + 1);
  document.querySelector('#quoteOutput').textContent = `${getQuote[random].Qoute}`;
  document.querySelector('#authorOutput').textContent = `${getQuote[random].author}`;
}

