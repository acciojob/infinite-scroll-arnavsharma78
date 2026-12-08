//your code here!

const list = document.getElementById('infi-list');
let itemCount = 0;

function addItems(count) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    itemCount++;
    const li = document.createElement('li');
    li.textContent = `Item ${itemCount}`;
    fragment.appendChild(li);
  }
  list.appendChild(fragment);
}

// Add 10 items by default
addItems(10);

// Handle scrolling inside #infi-list (if it has fixed height + overflow)
list.addEventListener('scroll', () => {
  if (list.scrollTop + list.clientHeight >= list.scrollHeight - 1) {
    addItems(2);
  }
});

// Handle window/document scrolling (if the whole page scrolls)
window.addEventListener('scroll', () => {
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1) {
    addItems(2);
  }
});