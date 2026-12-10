fetch('Data/updates.json')
  .then(response => response.json())
  .then(commits => {
    const list = document.getElementById('updates-list');

    commits.forEach(commit => {
      const item = document.createElement('li');

      const message = document.createElement('span');
      message.textContent = commit.message;

      const date = document.createElement('small');
      date.textContent = commit.date;

      item.appendChild(message);
      item.appendChild(date);

      list.appendChild(item);
    });
  })
  .catch(error => {
    console.error('Could not load changelog:', error);
  });