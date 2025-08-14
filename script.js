const searchInput = document.getElementById('search');
const list = document.getElementById('listitem');
const listItems = list.getElementsByTagName('li');

searchInput.addEventListener('input', function() {
  const filter = searchInput.value.toLowerCase();
  for (let i = 0; i < listItems.length; i++) {
    const itemText = listItems[i].textContent.toLowerCase();
    if (itemText.includes(filter)) {
      listItems[i].style.display = '';
    } else {
      listItems[i].style.display = 'none';
    }
  }
});
