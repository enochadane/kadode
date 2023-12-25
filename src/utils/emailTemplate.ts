interface EmailInput {
  name: string;
  message: string;
  gcClaimCode: string;
}

export const generateEmailTemplate = ({
  name,
  message,
  gcClaimCode,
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
          font-family: 'Arial', sans-serif;
        }

        .container {
          background-color: #fff;
          padding: 5px 30px;
          text-align: center;
          color: black;
          border-radius: 10px;
        }

        .blue-container {
          background-color: #543FD3;
          padding: 2% 15%;
          border-radius: 5px;
          margin: 20px 0;
          text-align: center;
          color: #ffffff;
        }

        .content {
          background-color: #ffffff;
          padding: 20px;
          border-radius: 5px;
          margin: 20px 0;
          display: inline-block;
          text-align: left;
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

        .button-container {
          text-align: center;
        }

        .button {
          display: inline-block;
          padding: 0px 30px;
          background-color: #543FD3;
          border-radius: 30px;
          margin-top: 20px;
        }

        .button-text {
          color: #ffffff;
          font-size: 14px;
          text-decoration: none;
        }

        .footer {
          text-align: center;
          margin-top: 20px;
          padding: 10px;
        }

        .footer a {
          text-decoration: underline;
          color: #3498db;
        }

        .footer p span#sentWith {
          font-size: 16px;
          color: #666;
        display: block;
        }

        .footer span#kadode {
          font-weight: bold;
          font-size: 28px;
          color: #111;
        font-family: sans;
        }

        .footer span#percentage {
          font-weight: bold;
          color: #111;
        }
      </style>
    </head>

    <body>
      <div class="blue-container">
        <div class="container">
          <div class="content">
            <div class="header">You got a gift from ${name}! 🎉</div>
            <div class="message">
              ${message}
            </div>
            <div class="button-container">
              <a href="${process.env.DOMAIN}/redeem-gift?claimCode=${gcClaimCode}" class="button" style="text-decoration: none; color: #ffffff; font-weight: bold; font-size: 12px;">
                <p class="button-text">Claim your Gift</p>
              </a>
            </div>
          </div>
          <div class="footer">
            <p><span id="sentWith">Sent with</span>
            <span id="kadode">kadode</span></p>
            <p><a href="#" target="_blank">Click here</a> to get <span id="percentage">25%</span> off your next gift.</p>
          </div>
        </div>
      </div>
    </body>

    </html>
  `;
};
