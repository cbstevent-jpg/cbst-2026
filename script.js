async function handleSubmission(e) {
        e.preventDefault();
        
        if(!activePay) {
            alert("Please select a payment method (bKash/Nagad)!");
            return;
        }

        const submitBtn = e.target.querySelector('button');
        submitBtn.innerText = "Processing... Please Wait";
        submitBtn.disabled = true;

        // আপনার দেওয়া URL টি এখানে বসানো হয়েছে
        const scriptURL = 'https://script.google.com/macros/s/AKfycbwkAEF94q13nbKhPA3w3jFP-ddvUTqVrplYc-iZJiXNSf9zhNEtkGOF4RyAWUQE7-KK/exec'; 
        
        const formData = new FormData();
        formData.append('name', document.getElementById('name').value);
        formData.append('sid', document.getElementById('sid').value);
        formData.append('batch', document.getElementById('batch').value);
        formData.append('perfType', document.getElementById('perfType').value);
        formData.append('otherPerf', document.getElementById('otherPerf').value || 'N/A');
        formData.append('payMethod', activePay);
        formData.append('tid', document.getElementById('tid').value);

        try {
            const response = await fetch(scriptURL, { method: 'POST', body: formData });
            const result = await response.json();
            
            if(result.result === 'success') {
                // গুগল শিট থেকে জেনারেট হওয়া টোকেনটি সাকসেস পেজে দেখানো হবে
                document.getElementById('tokenTxt').innerText = result.token;
                showSection('success-page');
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error('Error!', error.message);
            alert("Connection Error! Please check your internet or App Script Deployment.");
        } finally {
            submitBtn.innerText = "SUBMIT REGISTRATION";
            submitBtn.disabled = false;
        }
    }