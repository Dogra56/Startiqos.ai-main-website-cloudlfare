// emailjs-integration.js

// Initialize EmailJS
(function() {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    script.async = true;
    script.onload = function() {
        emailjs.init("0jt_W2k7OJ_MfsR6O");
    };
    document.head.appendChild(script);
})();

/**
 * Standardized function to handle form submission for Book Demo forms
 * @param {Object} config - Config object containing element IDs
 */
function setupBookDemoForm(config) {
    const {
        formId,
        submitBtnId,
        nameId,
        companyId,
        emailId,
        phoneId,
        roleId,
        stageId,
        serviceId,
        messageId,
        privacyId,
        successId
    } = config;

    const form = document.getElementById(formId);
    const submitBtn = document.getElementById(submitBtnId);
    const successMsg = document.getElementById(successId);

    if (!submitBtn) return;

    submitBtn.addEventListener('click', async (e) => {
        e.preventDefault();

        const name = nameId ? document.getElementById(nameId) : null;
        const company = companyId ? document.getElementById(companyId) : null;
        const email = emailId ? document.getElementById(emailId) : null;
        const phone = phoneId ? document.getElementById(phoneId) : null;
        const role = roleId ? document.getElementById(roleId) : null;
        const stage = stageId ? document.getElementById(stageId) : null;
        const service = serviceId ? document.getElementById(serviceId) : null;
        const message = messageId ? document.getElementById(messageId) : null;
        const privacy = privacyId ? document.getElementById(privacyId) : null;

        // Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let isValid = true;

        [name, company, email, phone, role, stage, service, privacy?.parentElement].forEach(el => el && (el.style.outline = ''));

        if (name && !name.value.trim()) { name.style.outline = '2px solid #ff2d6b'; isValid = false; }
        if (email && (!email.value.trim() || !emailRegex.test(email.value))) { email.style.outline = '2px solid #ff2d6b'; isValid = false; }
        if (role && !role.value.trim()) { role.style.outline = '2px solid #ff2d6b'; isValid = false; }
        if (stage && !stage.value.trim()) { stage.style.outline = '2px solid #ff2d6b'; isValid = false; }
        if (service && !service.value.trim()) { service.style.outline = '2px solid #ff2d6b'; isValid = false; }
        if (privacy && !privacy.checked) { privacy.parentElement.style.outline = '2px solid #ff2d6b'; isValid = false; }

        if (!isValid) return;

        // Disable button & Show loading
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Sending...';
        submitBtn.disabled = true;

        const params = {
            name: name?.value || 'N/A',
            email: email?.value || 'N/A',
            title: role?.value || 'N/A',
            message: message?.value || 'N/A',
            time: new Date().toLocaleString()
        };

        try {
            await emailjs.send('service_7pdf2d4', 'template_49fa6vo', params);
            
            // Success
            if (form) form.style.display = 'none';
            if (successMsg) successMsg.style.display = 'block';
            
            setTimeout(() => {
                // Trigger modal close logic if defined globally, or reset directly
                if (typeof closeM === 'function') closeM();
                if (typeof closeModal === 'function') closeModal();
                
                // Reset form
                if (form) form.reset();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
                if (successMsg) successMsg.style.display = 'none';
                if (form) form.style.display = 'block';
            }, 3000);
        } catch (error) {
            console.error('Full EmailJS Error:', error);
            if (error.status) console.error('Error Status:', error.status);
            if (error.text) console.error('Error Text:', error.text);
            
            alert('Failed to send message. Please check the browser console (F12) for error details.');
            
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }
    });
}
