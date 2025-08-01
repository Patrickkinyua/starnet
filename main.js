document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('paymentModal');
    const packages = document.querySelectorAll('.package-card');
    const closeBtn = document.querySelector('.close');
    
    packages.forEach(package => {
        package.addEventListener('click', function() {
            const packageText = this.textContent;
            document.getElementById('selected-package').textContent = packageText;
            const amount = packageText.match(/Ksh (\d+)/)[1];
            document.getElementById('package-amount').textContent = amount;
            modal.style.display = 'block';
        });
    });

    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });
});

function copyTillNumber() {
    navigator.clipboard.writeText('6839296')
        .then(() => {
            alert('Till number copied to clipboard!');
        })
        .catch(err => {
            console.error('Failed to copy till number:', err);
        });
}