const { google } = require("googleapis");

const auth = new google.auth.GoogleAuth({
  keyFile: "credentials.json",
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const SPREADSHEET_ID = "1BA8Tv0gweiwghHrQPMhKg5hskHcEX7bCHbhnMC9LaW8";

async function appendContact(data) {
  const client = await auth.getClient();

  const sheets = google.sheets({
    version: "v4",
    auth: client,
  });

  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: "Sheet1!A:E",
    valueInputOption: "USER_ENTERED",
    resource: {
      values: [
        [
          data.name,
          data.email,
          data.subject,
          data.message,
          new Date().toLocaleString(),
        ],
      ],
    },
  });
}

module.exports = appendContact;