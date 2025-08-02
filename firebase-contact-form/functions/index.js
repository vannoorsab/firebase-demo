const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();

exports.submit = functions.https.onRequest(async (req, res) => {
  try {
    await db.collection('contacts').add(req.body);
    res.status(200).send("Form submitted successfully.");
  } catch (e) {
    res.status(500).send("Error saving data.");
  }
});