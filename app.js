    // JavaScript functionality
    document.addEventListener('DOMContentLoaded', function () {
      // Initialize call history array
      let callHistory = [];

      // Favorite functionality
      const cardHearts = document.querySelectorAll('.card-heart');
      const heartCount = document.querySelector('.heart-count');

      cardHearts.forEach(heart => {
        heart.addEventListener('click', function () {
          this.classList.toggle('far');
          this.classList.toggle('fas');
          this.classList.toggle('text-red-500');

          // Update heart count
          const currentCount = parseInt(heartCount.textContent);
          if (this.classList.contains('fas')) {
            heartCount.textContent = currentCount + 1;
          } else {
            heartCount.textContent = currentCount - 1;
          }
        });
      });

      // Copy functionality
      const copyButtons = document.querySelectorAll('.copy-btn');
      const copyCount = document.querySelector('.copy-count');
      const coinCount = document.querySelector('.coin-count');

      copyButtons.forEach(button => {
        button.addEventListener('click', function () {
          const number = this.getAttribute('data-number');
          const name = this.getAttribute('data-name');

          // Copy to clipboard
          navigator.clipboard.writeText(number).then(() => {
            // Show alert
            alert(`Copied ${name} number: ${number}`);

            // Update copy count
            const currentCount = parseInt(copyCount.textContent);
            copyCount.textContent = currentCount + 1;

            // Add to history
            addToHistory('Copied', name, number);
          }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('Failed to copy number. Please try again.');
          });
        });
      });

      // Call functionality
      const callButtons = document.querySelectorAll('.call-btn');

      callButtons.forEach(button => {
        button.addEventListener('click', function () {
          const number = this.getAttribute('data-number');
          const name = this.getAttribute('data-name');
          const coinCountElement = document.querySelector('.coin-count');
          const currentCoins = parseInt(coinCountElement.textContent);

          // Check if user has enough coins
          if (currentCoins < 20) {
            alert(`You don't have enough coins to call. You need 20 coins but you have only ${currentCoins}.`);
            return;
          }

          // Show alert
          alert(`Calling ${name} at ${number}`);

          // Deduct 20 coins
          coinCountElement.textContent = currentCoins - 20;

          // Add to history with current time
          addToHistory('Called', name, number);
        });
      });

      // Clear history functionality
      const clearHistoryBtn = document.querySelector('.clear-history-btn');
      const historyContent = document.querySelector('.history-content');

      clearHistoryBtn.addEventListener('click', function () {
        // Clear all history items
        callHistory = [];
        renderHistory();
      });

      // Add to history function
      function addToHistory(action, name, number) {
        // Get current local time
        const now = new Date();
        const timeString = now.toLocaleTimeString();

        // Add to history array
        callHistory.unshift({
          action,
          name,
          number,
          time: timeString
        });

        // Render the updated history
        renderHistory();
      }

      // Render history function
      function renderHistory() {
        const historyContent = document.querySelector('.history-content');
        const noHistoryMessage = document.querySelector('.no-history-message');

        // Clear the history content
        historyContent.innerHTML = '';

        // If no history, show the message
        if (callHistory.length === 0) {
          historyContent.innerHTML = '<p class="text-gray-500 text-center py-6 no-history-message text-sm">No call history yet</p>';
          return;
        }

        // Hide the no history message
        if (noHistoryMessage) {
          noHistoryMessage.style.display = 'none';
        }

        // Add each history item to the DOM
        callHistory.forEach(item => {
          const historyItem = document.createElement('div');
          historyItem.className = 'flex justify-between items-center py-2 border-b border-gray-200 text-sm history-item';

          historyItem.innerHTML = `
            <div class="flex-1 min-w-0">
              <p class="font-medium text-gray-800 truncate">${item.action}: ${item.name}</p>
              <p class="text-xs text-gray-600 truncate">${item.number}</p>
            </div>
            <span class="text-xs text-gray-500 whitespace-nowrap pl-2">${item.time}</span>
          `;

          historyContent.appendChild(historyItem);
        });
      }
    });