// Get all popup elements
const popup1 = document.getElementById('popup1');
const popup2 = document.getElementById('popup2');
const popup3 = document.getElementById('popup3');
const popup4 = document.getElementById('popup4');

// Get all buttons
const migrateBtn = document.getElementById('migrateBtn');
const confirmBurnBtn = document.getElementById('confirmBurnBtn');
const confirmTxBtn = document.getElementById('confirmTxBtn');
const copyBtn = document.getElementById('copyBtn');

// Get input field
const txHashInput = document.getElementById('txHashInput');

// Get popup 4 elements
const popup4Title = document.getElementById('popup4Title');
const popup4Message = document.getElementById('popup4Message');
const loadingSpinner = document.getElementById('loadingSpinner');

// Function to show a popup
function showPopup(popup) {
    // Hide all popups
    document.querySelectorAll('.popup').forEach(p => p.classList.remove('active'));
    // Show the requested popup
    popup.classList.add('active');
}

// Step 1: Click "Migrate to v2" button
migrateBtn.addEventListener('click', () => {
    showPopup(popup2);
});

// Step 2: Copy burn address functionality
copyBtn.addEventListener('click', () => {
    const burnAddress = document.getElementById('burnAddress').textContent;
    navigator.clipboard.writeText(burnAddress).then(() => {
        // Visual feedback
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = '✓ Copied!';
        copyBtn.style.background = '#4caf50';
        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
            copyBtn.style.background = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
});

// Step 3: Click "Confirm Burn" button
confirmBurnBtn.addEventListener('click', () => {
    showPopup(popup3);
    // Clear any previous input
    txHashInput.value = '';
    txHashInput.focus();
});

// Step 4: Click "Confirm" button after entering transaction hash
confirmTxBtn.addEventListener('click', () => {
    const txHash = txHashInput.value.trim();
    
    // Basic validation
    if (!txHash) {
        alert('Please enter a transaction hash');
        return;
    }
    
    // Show loading popup
    showPopup(popup4);
    
    // Reset popup 4 to loading state
    popup4Title.textContent = 'Processing...';
    popup4Message.textContent = 'Please wait while we process your transaction';
    loadingSpinner.style.display = 'flex';
    popup4.querySelector('.popup-content').classList.remove('success');
    
    // Wait for 10 seconds
    setTimeout(() => {
        // Hide spinner
        loadingSpinner.style.display = 'none';
        
        // Show success message
        popup4Title.textContent = 'Confirmed!';
        popup4Message.textContent = 'Confirmed your wallet have been added to the airdrop slot';
        popup4.querySelector('.popup-content').classList.add('success');
    }, 10000); // 10 seconds
});

// Allow Enter key to submit transaction hash
txHashInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        confirmTxBtn.click();
    }
});

