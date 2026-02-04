import emailjs from '@emailjs/browser';

interface EmailData {
    to_email: string;
    from_name: string;
    from_email: string;
    phone: string;
    message: string;
}

// EmailJS configuration
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

// Debug: Log configuration status
console.log('📧 EmailJS Configuration:');
console.log('Service ID:', EMAILJS_SERVICE_ID ? '✅ Set' : '❌ Missing');
console.log('Template ID:', EMAILJS_TEMPLATE_ID ? '✅ Set' : '❌ Missing');
console.log('Public Key:', EMAILJS_PUBLIC_KEY ? '✅ Set' : '❌ Missing');

/**
 * Send email notification using EmailJS
 */
export const sendContactEmail = async (data: EmailData): Promise<boolean> => {
    // Check if EmailJS is configured
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
        console.warn('⚠️ EmailJS not configured. Email will not be sent.');
        console.log('Missing values:');
        if (!EMAILJS_SERVICE_ID) console.log('- VITE_EMAILJS_SERVICE_ID');
        if (!EMAILJS_TEMPLATE_ID) console.log('- VITE_EMAILJS_TEMPLATE_ID');
        if (!EMAILJS_PUBLIC_KEY) console.log('- VITE_EMAILJS_PUBLIC_KEY');
        return false;
    }

    try {
        console.log('📧 Sending email notification...');

        const templateParams = {
            to_email: 'tushar24@navgurukul.org', // Admin email
            from_name: data.from_name,
            from_email: data.from_email,
            phone: data.phone,
            message: data.message,
            submission_time: new Date().toLocaleString('en-IN', {
                dateStyle: 'full',
                timeStyle: 'short'
            })
        };

        console.log('Template params:', templateParams);

        const response = await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams,
            EMAILJS_PUBLIC_KEY
        );

        console.log('EmailJS Response:', response);

        if (response.status === 200) {
            console.log('✅ Email sent successfully!');
            return true;
        } else {
            console.error('❌ Email sending failed:', response);
            return false;
        }
    } catch (error: any) {
        console.error('❌ Error sending email:', error);
        console.error('Error details:', error.text || error.message);
        return false;
    }
};

/**
 * Send test email to verify configuration
 */
export const sendTestEmail = async (): Promise<boolean> => {
    return sendContactEmail({
        to_email: 'tushar24@navgurukul.org',
        from_name: 'Test User',
        from_email: 'test@example.com',
        phone: '+91 9876543210',
        message: 'This is a test email from Closétic contact form. If you receive this, email notifications are working!'
    });
};
