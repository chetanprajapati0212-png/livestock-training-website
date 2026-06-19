# श्री सती लाइवस्टॉक ट्रेनिंग सेंटर वेबसाइट

यह प्रोजेक्ट Next.js 16 (App Router) पर आधारित हिंदी-प्रथम, मोबाइल-फर्स्ट वेबसाइट है।

## मुख्य सुविधाएँ

- 100% हिंदी इंटरफ़ेस
- पेज: `/`, `/about`, `/courses`, `/register`, `/certificate`, `/contact`
- पंजीकरण फॉर्म (नाम, पिता का नाम, मोबाइल, ईमेल, पता, राज्य, जिला, पाठ्यक्रम)
- मोबाइल/ईमेल डुप्लीकेट रोकथाम (Google Apps Script बैकएंड)
- क्रमांक प्रारूप: `SSLTC-2026-00001`
- प्रमाणपत्र खोज और डाउनलोड (Google Sheets + Google Drive लिंक)
- सहायता संपर्क:
  - मोबाइल: `8529552449`
  - ईमेल: `shree.sati.livestock.training@gmail.com`

## स्थानीय रन

```bash
npm install
npm run dev
```

## आवश्यक Environment Variables

`.env.local` में:

```bash
GAS_REGISTRATION_ENDPOINT="https://script.google.com/macros/s/XXXXXXXX/exec"
GAS_CERTIFICATE_ENDPOINT="https://script.google.com/macros/s/XXXXXXXX/exec"
```

> फ्रंटएंड केवल Next.js API रूट्स (`/api/register`, `/api/certificate`) से बात करता है। शीट आईडी फ्रंटएंड में कहीं एक्सपोज नहीं होती।

## Google Sheets सेटअप

एक Google Spreadsheet बनाएं और ये शीट रखें:

### 1) Registrations

कॉलम क्रम:

1. Registration Number
2. Name
3. Father Name
4. Mobile
5. Email
6. Address
7. State
8. District
9. Course
10. Registration Date
11. Status

### 2) Certificates

कॉलम क्रम:

1. Registration Number
2. Certificate URL
3. Issue Date

एडमिन प्रक्रिया: प्रमाणपत्र PDF Google Drive में अपलोड करें, फिर `Certificates` शीट में Registration Number के साथ Drive URL और Issue Date भरें।

## Google Apps Script सेटअप

1. Google Apps Script प्रोजेक्ट बनाएं
2. `google-apps-script/Code.gs` का कोड पेस्ट करें
3. `appsscript.json` लागू करें
4. Script को Web App के रूप में deploy करें
   - Execute as: **Me**
   - Who has access: **Anyone** (या आवश्यकता अनुसार)
5. प्राप्त `/exec` URL को ऊपर दिए env vars में सेट करें

## गुणवत्ता जाँच

```bash
npm run lint
npm run build
```
