export function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export function getOtpHtml(otp) {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>OTP</title>
        </head>
        <style>
            body {
                font-family: Arial, sans-serif;
                text-align: center;
                padding: 20px;
                background-color: #f5f5f5;
                margin: 0;
                padding: 0;
            }
            
            h1 {
                color: #333;
                font-size: 24px;
                margin: 0;
                padding: 0;
                font-weight: bold;
                text-align: center;
                line-height: 1.5;
            }
                
            p {
                color: #666;
                font-size: 16px;
                margin: 0;
                padding: 0;
                text-align: center;
                line-height: 1.5;
                margin-top: 20px;
            }

        </style>
        <body>
            <h1>Your OTP is ${otp}</h1>
            <p>Please use this OTP to verify your email address.</p>
            <p>This OTP will expire in 5 minutes.</p>
        </body>
        </html>
    `;
}