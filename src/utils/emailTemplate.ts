import path from "path";

interface EmailInput {
  name: string;
  message: string;
  giftCardLink: string;
}

const imagePath = path.join(__dirname, "/images/logo.png");

export const generateEmailTemplate = ({
  name,
  message,
  giftCardLink,
}: EmailInput) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Email Template</title>
      <style>
        body {
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
        }
    
        .container {
          background-color: #f4f4f4;
          padding: 5px 30px;
        }
    
        .content {
          background-color: #ffffff;
          padding: 20px;
          border-radius: 5px;
          margin: 20px 0;
        }
    
        .header {
          font-weight: bold;
          font-size: 20px;
          margin-bottom: 10px;
        }
    
        .message {
          font-size: 16px;
          margin-bottom: 20px;
        }
    
        .image {
          max-width: 100%;
          height: auto;
          border-radius: 5px;
        }
    
        .button {
          display: inline-block;
          padding: 10px 20px;
          background-color: #3498db;
          color: #ffffff;
          text-decoration: none;
          border-radius: 5px;
          margin-top: 20px;
        }
    
        .footer {
          text-align: center;
          margin-top: 20px;
        }
    
        .footer a {
          text-decoration: underline;
          color: #3498db;
        }
      </style>
    </head>
    
    <body>
      <div class="container">
        <div class="content">
          <div class="header">You got a gift from John ${name}! 🎉</div>
          <div class="message">
            <p>${message} 😊</p>
          </div>
          <img class="image" src=${imagePath} alt="Gift Image">
          <a href="#" class="button">Claim your Gift</a>
        </div>
        <div class="footer">
          <p>Sent with Kadode. <a href="#" target="_blank">Click here</a> to get 25% off your next gift.</p>
        </div>
      </div>
    </body>

    </html>
  `;
};
