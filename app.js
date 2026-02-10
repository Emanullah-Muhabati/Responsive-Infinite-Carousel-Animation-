//duplicade cards
const content = document.querySelectorAll('.content');
content.forEach((item) => {
  const clone = [...item.children];

  for(const el of clone) {
    item.appendChild(el.cloneNode(true));
  }
});