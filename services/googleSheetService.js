const { google } = require("googleapis");

/* -------- Google Auth -------- */

const auth = new google.auth.GoogleAuth({
  credentials: process.env.GOOGLE_CREDENTIALS
    ? JSON.parse(process.env.GOOGLE_CREDENTIALS)
    : require("../credentials.json"),
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

/* -------- Spreadsheet ID -------- */

const SPREADSHEET_ID = "1BA8Tv0gweiwghHrQPMhKg5hskHcEX7bCHbhnMC9LaW8";

/* -------- Append Contact -------- */

async function appendContact(data) {
  try {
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

    return true;

  } catch (error) {

    console.error("Google Sheets Error:", error);

    throw new Error("Failed to write to Google Sheets");

  }
}

module.exports = appendContact;